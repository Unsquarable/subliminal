import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getBooksByTopic } from '../services/gutendex';
import { addToLibrary, removeFromLibrary, getLibrary } from '../services/storage';
import { ArrowLeft, Heart, Trash2, Loader2 } from 'lucide-react';

const Topic = () => {
    const { topicName } = useParams();
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [library, setLibrary] = useState([]);

    useEffect(() => {
        loadLibrary();
        loadBooks();
    }, [topicName]);

    const loadLibrary = async () => {
        const lib = await getLibrary();
        setLibrary(lib);
    };

    const loadBooks = async () => {
        setLoading(true);
        try {
            const results = await getBooksByTopic(topicName);
            setBooks(results);
            setHasMore(results.length >= 12); // If we got a full page, there might be more
        } catch (err) {
            console.error('Failed to load books:', err);
        } finally {
            setLoading(false);
        }
    };

    const loadMore = async () => {
        // For now, we'll just show the initial set
        // In a real implementation, you'd pass offset/page to the API
        setHasMore(false);
    };

    const handleAddToLibrary = async (e, book) => {
        e.preventDefault();
        await addToLibrary(book);
        await loadLibrary();
    };

    const handleRemoveFromLibrary = async (e, bookId) => {
        e.preventDefault();
        await removeFromLibrary(bookId);
        await loadLibrary();
    };

    const isInLibrary = (bookId) => library.some(b => b.id === bookId);

    const formatTopicName = (topic) => {
        return topic.split('-').map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    };

    return (
        <div className="min-h-screen bg-[var(--bg-primary)]">
            {/* Header */}
            <div className="bg-[var(--bg-secondary)] border-b border-[var(--border)] sticky top-0 z-10 shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/')}
                            className="p-2 rounded-full hover:bg-[var(--bg-tertiary)] transition-colors"
                        >
                            <ArrowLeft className="w-6 h-6 text-[var(--text-primary)]" />
                        </button>
                        <div>
                            <h1 className="text-3xl font-bold text-[var(--text-primary)]">
                                {formatTopicName(topicName)}
                            </h1>
                            <p className="text-[var(--text-secondary)] mt-1">
                                Explore public domain classics
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 className="w-12 h-12 animate-spin text-[var(--accent)] mb-4" />
                        <p className="text-[var(--text-secondary)]">Loading books...</p>
                    </div>
                ) : books.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-[var(--text-secondary)] text-lg">
                            No books found in this category.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                            {books.map((book) => (
                                <BookCard
                                    key={book.id}
                                    book={book}
                                    inLibrary={isInLibrary(book.id)}
                                    onAddToLibrary={(e) => handleAddToLibrary(e, book)}
                                    onRemoveFromLibrary={(e) => handleRemoveFromLibrary(e, book.id)}
                                />
                            ))}
                        </div>

                        {/* Load More */}
                        {hasMore && (
                            <div className="flex justify-center mt-12">
                                <button
                                    onClick={loadMore}
                                    className="px-6 py-3 bg-[var(--accent)] text-[var(--on-accent)] rounded-xl font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105"
                                >
                                    Load More
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

// Material Design Book Card
const BookCard = ({ book, inLibrary, onAddToLibrary, onRemoveFromLibrary }) => {
    return (
        <Link
            to={`/read/${book.id}`}
            className="group relative bg-[var(--bg-secondary)] rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-[var(--border)]"
        >
            {/* Cover */}
            <div className="aspect-[2/3] bg-gradient-to-br from-[var(--bg-tertiary)] to-[var(--bg-primary)] relative overflow-hidden">
                {book.cover ? (
                    <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-[var(--text-secondary)] opacity-50">
                        <span className="text-4xl">📖</span>
                    </div>
                )}

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-medium px-4 text-center text-sm">
                        Read Now
                    </span>
                </div>
            </div>

            {/* Info */}
            <div className="p-3">
                <h3 className="font-semibold text-sm text-[var(--text-primary)] line-clamp-2 leading-tight">
                    {book.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-1">
                    {book.authors.map(a => a.name).join(', ')}
                </p>
            </div>

            {/* Library Button */}
            <button
                onClick={inLibrary ? onRemoveFromLibrary : onAddToLibrary}
                className="absolute top-2 right-2 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:scale-110 transition-transform z-10"
                title={inLibrary ? 'Remove from library' : 'Add to library'}
            >
                {inLibrary ? (
                    <Trash2 className="w-4 h-4 text-red-600" />
                ) : (
                    <Heart className="w-4 h-4 text-[var(--accent)]" />
                )}
            </button>
        </Link>
    );
};

export default Topic;
