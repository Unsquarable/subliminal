const OL_BASE = 'https://openlibrary.org';
const IA_BASE = 'https://archive.org';

/**
 * Helper to fetch with proxy fallback
 */
const fetchWithProxy = async (url) => {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.warn(`Direct fetch failed for ${url}, trying proxy...`);
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;
        const proxyResponse = await fetch(proxyUrl);
        if (!proxyResponse.ok) throw new Error('Proxy response was not ok');
        return await proxyResponse.json();
    }
};

/**
 * Search for books using Open Library
 * @param {string} query 
 * @returns {Promise<Array>}
 */
export const searchBooks = async (query) => {
    try {
        // Filter for books with full text available
        const fullQuery = `${query} has_fulltext:true`;
        const data = await fetchWithProxy(`${OL_BASE}/search.json?q=${encodeURIComponent(fullQuery)}&fields=key,title,author_name,cover_i,ia&limit=20`);
        return data.docs
            .filter(doc => doc.ia && doc.ia.length > 0) // Must have IA identifier
            .map(formatBook);
    } catch (error) {
        console.error('Error searching books:', error);
        return [];
    }
};

/**
 * Get trending/popular books
 * @returns {Promise<Array>}
 */
export const getPopularBooks = async () => {
    try {
        // Use search with full text filter to get readable books
        const query = 'has_fulltext:true';
        const data = await fetchWithProxy(`${OL_BASE}/search.json?q=${encodeURIComponent(query)}&fields=key,title,author_name,cover_i,ia&sort=editions&limit=12`);
        return data.docs
            .filter(doc => doc.ia && doc.ia.length > 0)
            .map(formatBook);
    } catch (error) {
        console.error('Error fetching popular books:', error);
        return [];
    }
};

/**
 * Get books by subject/topic
 * @param {string} topic 
 * @returns {Promise<Array>}
 */
export const getBooksByTopic = async (topic) => {
    try {
        // Filter for books with full text in readable formats
        const query = `subject:${topic.toLowerCase()} has_fulltext:true`;
        const data = await fetchWithProxy(`${OL_BASE}/search.json?q=${encodeURIComponent(query)}&fields=key,title,author_name,cover_i,ia&limit=12`);

        return data.docs
            .filter(doc => doc.ia && doc.ia.length > 0)
            .map(formatBook); // Use formatBook as the structure matches search results now
    } catch (error) {
        console.error('Error fetching books by topic:', error);
        return [];
    }
};

/**
 * Get book details by ID (Open Library Work Key)
 * @param {string} id - e.g., "/works/OL12345W" or just "OL12345W"
 * @returns {Promise<Object>}
 */
export const getBook = async (id) => {
    try {
        // Ensure ID is in /works/ format for API, but handle if passed without
        const workKey = id.startsWith('/works/') ? id : `/works/${id}`;

        const response = await fetch(`${OL_BASE}${workKey}.json`);
        const data = await response.json();

        // We need to find an edition with an IA ID to get content
        // This is a bit tricky with just the Work ID. 
        // We'll search for editions of this work that have full text.
        // Increasing limit to ensure we find a readable version if one exists.
        const editionsResp = await fetch(`${OL_BASE}${workKey}/editions.json?limit=50`);
        const editionsData = await editionsResp.json();

        const readableEdition = editionsData.entries.find(e => e.ocaid || (e.ia_box_id));

        return {
            id: workKey.replace('/works/', ''),
            title: data.title,
            authors: data.authors ? await Promise.all(data.authors.map(async a => {
                const authResp = await fetch(`${OL_BASE}${a.author.key}.json`);
                const authData = await authResp.json();
                return { name: authData.name };
            })) : [{ name: 'Unknown Author' }],
            cover: data.covers ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg` : null,
            ia: readableEdition ? (readableEdition.ocaid || readableEdition.ia_box_id) : null
        };
    } catch (error) {
        console.error('Error fetching book details:', error);
        return null;
    }
};

/**
 * Get text URL from book object
 * @param {Object} book 
 * @returns {string|null}
 */
export const getBookTextUrl = (book) => {
    if (!book.ia) return null;
    // Construct IA download URL for plain text
    // Usually: https://archive.org/download/<identifier>/<identifier>_djvu.txt
    return `${IA_BASE}/download/${book.ia}/${book.ia}_djvu.txt`;
};

/**
 * Fetch book content (text)
 * @param {string} url 
 * @returns {Promise<string>}
 */
export const fetchBookContent = async (url) => {
    try {
        // Use CORS proxy for IA content
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;
        const response = await fetch(proxyUrl);

        if (response.status === 401 || response.status === 403 || response.status === 500) {
            throw new Error('This book is likely copyrighted or unavailable for free reading.');
        }

        if (!response.ok) throw new Error('Failed to fetch content');
        return await response.text();
    } catch (error) {
        console.error('Error fetching book content:', error);
        // If it's a network error (CORS often shows as this), it might also be restricted
        if (error.message === 'Failed to fetch' || error.message.includes('NetworkError')) {
            throw new Error('Unable to access book content. It may be restricted or unavailable.');
        }
        throw error;
    }
};

// Helpers

const formatBook = (doc) => ({
    id: doc.key.replace('/works/', ''),
    title: doc.title,
    authors: doc.author_name ? doc.author_name.map(name => ({ name })) : [{ name: 'Unknown' }],
    cover: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg` : null,
    ia: doc.ia ? doc.ia[0] : null
});

const formatWork = (work) => ({
    id: work.key.replace('/works/', ''),
    title: work.title,
    authors: work.authors ? work.authors.map(a => ({ name: a.name })) : [{ name: 'Unknown' }],
    cover: work.cover_id ? `https://covers.openlibrary.org/b/id/${work.cover_id}-L.jpg` : null,
    // Note: Trending/Subject works might not have 'ia' field directly populated in the summary.
    // We might need to fetch details later or hope 'availability' info is there.
    // For now, we'll let getBook handle finding the IA ID.
    ia: work.ia || null
});
