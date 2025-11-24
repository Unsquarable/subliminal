import { openDB } from 'idb';

const DB_NAME = 'reading-app-db';
const STORE_NAME = 'sessions';
const LIBRARY_STORE = 'library';

const initDB = async () => {
    return openDB(DB_NAME, 2, {
        upgrade(db) {
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
            }
            if (!db.objectStoreNames.contains(LIBRARY_STORE)) {
                db.createObjectStore(LIBRARY_STORE, { keyPath: 'id' });
            }
        },
    });
};

export const saveSession = async (sessionData) => {
    const db = await initDB();
    return db.add(STORE_NAME, {
        ...sessionData,
        timestamp: Date.now()
    });
};

export const getSessions = async () => {
    const db = await initDB();
    return db.getAll(STORE_NAME);
};

export const getSession = async (id) => {
    const db = await initDB();
    return db.get(STORE_NAME, Number(id));
};

// Library Functions

export const addToLibrary = async (book) => {
    const db = await initDB();
    return db.put(LIBRARY_STORE, book);
};

export const removeFromLibrary = async (bookId) => {
    const db = await initDB();
    return db.delete(LIBRARY_STORE, bookId);
};

export const getLibrary = async () => {
    const db = await initDB();
    return db.getAll(LIBRARY_STORE);
};
