import protobuf from 'protobufjs';
import JSZip from 'jszip';
import { PROTO_SCHEMA } from './protoSchema.js';

const DB_NAME = 'SubliminalStudio';
const DB_VERSION = 1;
const STORE_NAME = 'recordings';

/**
 * Singleton class to manage IndexedDB dataset operations
 * and protobuf/ZIP export bundling.
 */
class DatasetStore {
    constructor() {
        this.dbPromise = this.initDB();
        this.RecordingMessage = null;
        this.initProtobuf();
    }

    // --- Initialization --- //

    async initDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
                    store.createIndex('label', 'label', { unique: false });
                    store.createIndex('created_at', 'created_at', { unique: false });
                }
            };

            request.onsuccess = (event) => resolve(event.target.result);
            request.onerror = (event) => reject(`IndexedDB error: ${event.target.error}`);
        });
    }

    // Initialize the Protobuf models from the string schema
    initProtobuf() {
        try {
            const root = protobuf.parse(PROTO_SCHEMA).root;
            this.RecordingMessage = root.lookupType("Recording");
        } catch (e) {
            console.error("Failed to parse Protobuf schema:", e);
        }
    }


    // --- CRUD Operations --- //

    /**
     * Generates a unique short ID for collision-free filenames.
     */
    generateShortId() {
        return Math.random().toString(36).substring(2, 6);
    }

    /**
     * Save a JSON recording object into the database.
     * @param {Object} recordingData 
     * @returns {Promise<string>} The ID of the saved recording
     */
    async saveRecording(recordingData) {
        const db = await this.dbPromise;

        // Ensure it has an ID
        if (!recordingData.id) {
            const ts = Date.now();
            const uuid = this.generateShortId();
            recordingData.id = `${recordingData.label}_${ts}_${uuid}`;
            recordingData.created_at = ts;
        }

        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const request = store.put(recordingData);

            request.onsuccess = () => resolve(recordingData.id);
            request.onerror = (e) => reject(`Save error: ${e.target.error}`);
        });
    }

    /**
     * Retrieve all recordings
     * @returns {Promise<Array>} Array of recording objects
     */
    async getAll() {
        const db = await this.dbPromise;
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const store = tx.objectStore(STORE_NAME);
            const request = store.getAll();

            request.onsuccess = () => {
                // Sort by newest first
                const records = request.result || [];
                resolve(records.sort((a, b) => b.created_at - a.created_at));
            };
            request.onerror = (e) => reject(`Get all error: ${e.target.error}`);
        });
    }

    /**
     * Delete a recording by ID
     */
    async deleteRecording(id) {
        const db = await this.dbPromise;
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const request = store.delete(id);

            request.onsuccess = () => resolve();
            request.onerror = (e) => reject(`Delete error: ${e.target.error}`);
        });
    }

    /**
     * Clear entire dataset
     */
    async clearAll() {
        const db = await this.dbPromise;
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const request = store.clear();

            request.onsuccess = () => resolve();
            request.onerror = (e) => reject(`Clear error: ${e.target.error}`);
        });
    }


    // --- Export Operations --- //

    /**
     * Serializes a recording object to Protobuf Uint8Array
     * @param {Object} recordingObj 
     */
    _encodeProtobuf(recordingObj) {
        if (!this.RecordingMessage) throw new Error("Protobuf schema not loaded");
        const errMsg = this.RecordingMessage.verify(recordingObj);
        if (errMsg) throw Error(errMsg);
        const message = this.RecordingMessage.create(recordingObj);
        return this.RecordingMessage.encode(message).finish();
    }

    /**
     * Helper to trigger browser download
     * @param {Blob} blob 
     * @param {string} filename 
     */
    _downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    /**
     * Export a single recording as a .pb file
     * @param {string} id 
     */
    async exportSingle(id) {
        const db = await this.dbPromise;
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const store = tx.objectStore(STORE_NAME);
            const request = store.get(id);

            request.onsuccess = () => {
                const record = request.result;
                if (!record) return reject(new Error("Record not found"));

                try {
                    const buffer = this._encodeProtobuf(record);
                    const blob = new Blob([buffer], { type: 'application/octet-stream' });
                    this._downloadBlob(blob, `${record.id}.pb`);
                    resolve();
                } catch (e) {
                    reject(e);
                }
            };
            request.onerror = (e) => reject(e);
        });
    }

    /**
     * Export all recordings bundled into a single ZIP file
     * Features zero-collision filenames: label_timestamp_uuid.pb
     */
    async exportZip() {
        const records = await this.getAll();
        if (records.length === 0) {
            throw new Error("No recordings to export");
        }

        const zip = new JSZip();

        // Add each record as a flat .pb file in the zip
        // e.g., nod_17104123_a8b2.pb
        for (const record of records) {
            try {
                const buffer = this._encodeProtobuf(record);
                zip.file(`${record.id}.pb`, buffer);
            } catch (e) {
                console.warn(`Skipping malformed record ${record.id}:`, e);
            }
        }

        // Generate zip blob and trigger download
        const zipBlob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
        const ts = new Date().toISOString().replace(/[:.]/g, '-');
        this._downloadBlob(zipBlob, `subliminal-dataset-${ts}.zip`);
    }
}

export const datasetStore = new DatasetStore();
