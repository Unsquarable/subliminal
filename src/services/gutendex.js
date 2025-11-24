const BASE_URL = 'https://gutendex.com';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

/**
 * Cache helper for Gutendex results (since catalog doesn't change often)
 */
const cache = {
    get: (key) => {
        try {
            const item = localStorage.getItem(`gutendex_${key}`);
            if (!item) return null;

            const { data, timestamp } = JSON.parse(item);
            if (Date.now() - timestamp > CACHE_DURATION) {
                localStorage.removeItem(`gutendex_${key}`);
                return null;
            }
            return data;
        } catch (error) {
            return null;
        }
    },
    set: (key, data) => {
        try {
            localStorage.setItem(`gutendex_${key}`, JSON.stringify({
                data,
                timestamp: Date.now()
            }));
        } catch (error) {
            // Ignore storage errors
        }
    }
};

/**
 * Fetch with timeout and retry logic
 */
const fetchWithTimeout = async (url, timeout = 10000, retries = 2) => {
    for (let i = 0; i <= retries; i++) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), timeout);

            const response = await fetch(url, { signal: controller.signal });
            clearTimeout(timeoutId);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return response;
        } catch (error) {
            if (i === retries) {
                throw error;
            }
            await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
        }
    }
};

/**
 * Search for books
 */
export const searchBooks = async (query) => {
    const cacheKey = `search_${query}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    try {
        const response = await fetchWithTimeout(`${BASE_URL}/books?search=${encodeURIComponent(query)}`);
        const data = await response.json();
        const results = data.results.map(formatBook);
        cache.set(cacheKey, results);
        return results;
    } catch (error) {
        console.error('Error searching books:', error);
        return [];
    }
};

/**
 * Get popular/trending books
 */
export const getPopularBooks = async () => {
    const cacheKey = 'popular';
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    try {
        const response = await fetchWithTimeout(`${BASE_URL}/books?sort=popular&languages=en`);
        const data = await response.json();
        const results = data.results.slice(0, 12).map(formatBook);
        cache.set(cacheKey, results);
        return results;
    } catch (error) {
        console.error('Error fetching popular books:', error);
        return [];
    }
};

/**
 * Get books by topic/subject
 */
export const getBooksByTopic = async (topic) => {
    const cacheKey = `topic_${topic}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    try {
        const response = await fetchWithTimeout(`${BASE_URL}/books?topic=${encodeURIComponent(topic.toLowerCase())}&languages=en`);
        const data = await response.json();
        const results = data.results.slice(0, 12).map(formatBook);
        cache.set(cacheKey, results);
        return results;
    } catch (error) {
        console.error(`Error fetching books for topic "${topic}":`, error);
        return [];
    }
};

/**
 * Get book details by ID
 */
export const getBook = async (id) => {
    const cacheKey = `book_${id}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    try {
        const response = await fetchWithTimeout(`${BASE_URL}/books/${id}`);
        const data = await response.json();
        const result = formatBook(data);
        cache.set(cacheKey, result);
        return result;
    } catch (error) {
        console.error('Error fetching book details:', error);
        return null;
    }
};

/**
 * Get the best available text URL for a book
 */
export const getBookTextUrl = (book) => {
    if (!book.formats) return null;

    const preferredFormats = [
        'text/plain; charset=utf-8',
        'text/plain; charset=us-ascii',
        'text/plain',
        'text/html; charset=utf-8',
        'text/html'
    ];

    for (const format of preferredFormats) {
        if (book.formats[format]) {
            return book.formats[format];
        }
    }

    return null;
};

/**
 * Fetch book content
 */
export const fetchBookContent = async (url) => {
    try {
        const response = await fetchWithTimeout(url, 15000);
        const contentType = response.headers.get('content-type');

        if (contentType && contentType.includes('text/html')) {
            return await response.text();
        } else {
            return await response.text();
        }
    } catch (error) {
        console.error('Error fetching book content:', error);
        if (error.name === 'AbortError') {
            throw new Error('Book content took too long to load. Please try again or choose a different book.');
        }
        throw new Error('Unable to load book content. The file may be unavailable.');
    }
};

/**
 * Format book data
 */
const formatBook = (book) => ({
    id: book.id,
    title: book.title,
    authors: book.authors && book.authors.length > 0
        ? book.authors.map(a => ({ name: a.name }))
        : [{ name: 'Unknown Author' }],
    cover: book.formats && book.formats['image/jpeg']
        ? book.formats['image/jpeg']
        : null,
    formats: book.formats || {}
});
