/**
 * OpenCV.js Loader
 * Dynamically loads OpenCV.js from CDN and initializes it
 */

let cvInstance = null;
let loadingPromise = null;

/**
 * Load OpenCV.js library
 * @returns {Promise<any>} Resolves with cv instance when ready
 */
export const loadOpenCV = () => {
    // Return existing instance if already loaded
    if (cvInstance) {
        return Promise.resolve(cvInstance);
    }

    // Return existing promise if already loading
    if (loadingPromise) {
        return loadingPromise;
    }

    loadingPromise = new Promise((resolve, reject) => {
        // Check if already loaded in window
        if (window.cv && window.cv.Mat) {
            cvInstance = window.cv;
            resolve(cvInstance);
            return;
        }

        console.log('[OpenCV] Loading OpenCV.js from CDN...');

        const script = document.createElement('script');
        script.src = 'https://docs.opencv.org/4.10.0/opencv.js';
        script.async = true;

        script.onload = () => {
            console.log('[OpenCV] Script loaded, waiting for cv module...');

            // OpenCV.js needs time to initialize after script load
            const checkInterval = setInterval(() => {
                if (window.cv && window.cv.Mat) {
                    clearInterval(checkInterval);
                    cvInstance = window.cv;
                    console.log('[OpenCV] OpenCV.js ready!');
                    resolve(cvInstance);
                }
            }, 50);

            // Timeout after 10 seconds
            setTimeout(() => {
                clearInterval(checkInterval);
                if (!cvInstance) {
                    const error = new Error('OpenCV.js initialization timeout');
                    console.error('[OpenCV]', error);
                    reject(error);
                }
            }, 10000);
        };

        script.onerror = (error) => {
            const err = new Error('Failed to load OpenCV.js from CDN');
            console.error('[OpenCV]', err, error);
            reject(err);
        };

        document.body.appendChild(script);
    });

    return loadingPromise;
};

/**
 * Check if OpenCV is loaded
 * @returns {boolean}
 */
export const isOpenCVLoaded = () => {
    return cvInstance !== null;
};

/**
 * Get OpenCV instance (must be loaded first)
 * @returns {any|null}
 */
export const getOpenCV = () => {
    return cvInstance;
};
