import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

const MarginNote = ({ analysis, index }) => {
    const [showOverlay, setShowOverlay] = useState(false);
    const noteRef = useRef(null);
    const overlayRef = useRef(null);

    // Handle click outside to close overlay
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (showOverlay &&
                overlayRef.current &&
                !overlayRef.current.contains(event.target) &&
                !noteRef.current.contains(event.target)) {
                setShowOverlay(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showOverlay]);

    if (!analysis) return null;

    const { sentiment, emotion, topic, complexity } = analysis;

    // Helper to get color based on sentiment/emotion
    const getSentimentColor = (label) => {
        switch (label) {
            case 'POSITIVE': return 'text-green-500';
            case 'NEGATIVE': return 'text-red-500';
            default: return 'text-gray-500';
        }
    };

    const toggleOverlay = () => {
        setShowOverlay(!showOverlay);
    };

    return (
        <>
            <div
                ref={noteRef}
                className="nlp-margin-note absolute right-full top-1/2 -translate-y-1/2 mr-32 w-24 text-right pr-2 opacity-60 hover:opacity-100 transition-opacity flex flex-col justify-center items-end cursor-pointer"
                style={{ marginRight: '12px' }}
                onClick={toggleOverlay}
            >
                {/* Sentiment */}
                <div className={`font-medium text-xs ${getSentimentColor(sentiment.label)}`}>
                    {sentiment.label.toLowerCase()}
                </div>

                {/* Complexity */}
                <div className="text-[var(--text-secondary)] text-[10px] uppercase tracking-wider">
                    {complexity.level}
                </div>
            </div>

            {/* Overlay Portal */}
            {showOverlay && noteRef.current && createPortal(
                <div
                    ref={overlayRef}
                    className="fixed z-50 p-4 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg shadow-xl text-sm w-80 backdrop-blur-md bg-opacity-95"
                    style={{
                        top: Math.max(10, Math.min(window.innerHeight - 400, noteRef.current.getBoundingClientRect().top)), // Prevent going off-screen vertically
                        left: Math.max(10, noteRef.current.getBoundingClientRect().left - 340), // Position to the left of the note, wider offset
                    }}
                >
                    <h4 className="font-bold mb-3 text-[var(--text-primary)] border-b border-[var(--border)] pb-2">Paragraph {index + 1}</h4>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3 text-xs">
                            <div>
                                <span className="text-[var(--text-secondary)] block mb-0.5">Sentiment</span>
                                <span className={`font-medium ${getSentimentColor(sentiment.label)}`}>
                                    {sentiment.label} ({Math.round(sentiment.score * 100)}%)
                                </span>
                            </div>
                            <div>
                                <span className="text-[var(--text-secondary)] block mb-0.5">Emotion</span>
                                <span className="font-medium">{emotion.label} ({Math.round(emotion.score * 100)}%)</span>
                            </div>
                            <div>
                                <span className="text-[var(--text-secondary)] block mb-0.5">Action</span>
                                <span className="font-medium capitalize">{analysis.action}</span>
                            </div>
                            <div>
                                <span className="text-[var(--text-secondary)] block mb-0.5">Time</span>
                                <span className="font-medium">{analysis.readingTime}s</span>
                            </div>
                        </div>

                        <div>
                            <span className="text-[var(--text-secondary)] block text-xs mb-1">Cognitive Load</span>
                            <div className="w-full bg-[var(--bg-tertiary)] rounded-full h-1.5 mb-1">
                                <div
                                    className="bg-[var(--accent)] h-1.5 rounded-full transition-all duration-500"
                                    style={{ width: `${analysis.cognitiveLoad.score}%` }}
                                ></div>
                            </div>
                            <div className="flex justify-between text-[10px] text-[var(--text-secondary)]">
                                <span>{analysis.cognitiveLoad.level}</span>
                                <span>{analysis.cognitiveLoad.score}/100</span>
                            </div>
                        </div>

                        {analysis.topics && analysis.topics.length > 0 && (
                            <div>
                                <span className="text-[var(--text-secondary)] block text-xs mb-1">Topics</span>
                                <div className="flex flex-wrap gap-1.5">
                                    {analysis.topics.map(t => (
                                        <span key={t} className="px-2 py-1 bg-[var(--bg-tertiary)] rounded text-[10px] font-medium">#{t}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {analysis.names && analysis.names.length > 0 && (
                            <div>
                                <span className="text-[var(--text-secondary)] block text-xs mb-1">Entities</span>
                                <div className="flex flex-wrap gap-1.5">
                                    {analysis.names.map(n => (
                                        <span key={n} className="px-2 py-1 border border-[var(--border)] rounded text-[10px] bg-[var(--bg-primary)]">{n}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>,
                document.body
            )}
        </>
    );
};

export default MarginNote;
