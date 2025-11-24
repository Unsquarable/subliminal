import React, { useEffect, useState, useRef } from 'react';
import { getSessions, getSession } from '../services/storage';
import { getBook, getBookTextUrl, fetchBookContent } from '../services/gutendex';
import { Play, Pause, FastForward, Rewind, Clock, Calendar } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

const Replay = () => {
    const { sessionId } = useParams();
    const [sessions, setSessions] = useState([]);
    const [currentSession, setCurrentSession] = useState(null);
    const [bookContent, setBookContent] = useState('');
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackSpeed, setPlaybackSpeed] = useState(1);
    const [currentTime, setCurrentTime] = useState(0); // Relative time in ms
    const [duration, setDuration] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const contentRef = useRef(null);
    const requestRef = useRef(null);
    const startTimeRef = useRef(0);
    const lastFrameTimeRef = useRef(0);

    // Load all sessions
    useEffect(() => {
        const load = async () => {
            const allSessions = await getSessions();
            setSessions(allSessions.sort((a, b) => b.timestamp - a.timestamp));
        };
        load();
    }, []);

    // Load specific session and test book content
    useEffect(() => {
        const load = async () => {
            if (!sessionId) return;

            setLoading(true);
            setError(null);
            try {
                const session = await getSession(sessionId);
                if (!session) {
                    setError('Session not found');
                    setLoading(false);
                    return;
                }
                setCurrentSession(session);

                // Calculate duration
                if (session.dataPoints.length > 0) {
                    const start = session.dataPoints[0].timestamp;
                    const end = session.dataPoints[session.dataPoints.length - 1].timestamp;
                    setDuration(end - start);
                }

                // Use embedded test book
                const { TEST_BOOK } = await import('../services/testBook');
                setBookContent(TEST_BOOK.content);
                setLoading(false);
            } catch (err) {
                console.error('Failed to load session:', err);
                setError('Failed to load session data');
                setLoading(false);
            }
        };

        load();
    }, [sessionId]);

    // Playback Loop
    useEffect(() => {
        if (isPlaying) {
            startTimeRef.current = performance.now() - (currentTime / playbackSpeed);
            lastFrameTimeRef.current = performance.now();
            requestRef.current = requestAnimationFrame(animate);
        } else {
            cancelAnimationFrame(requestRef.current);
        }
        return () => cancelAnimationFrame(requestRef.current);
    }, [isPlaying, playbackSpeed]);

    const animate = (time) => {
        const elapsed = (time - startTimeRef.current) * playbackSpeed;
        // Actually, simpler logic:
        // Delta time * speed
        const now = performance.now();
        const delta = now - lastFrameTimeRef.current;
        lastFrameTimeRef.current = now;

        setCurrentTime(prev => {
            const next = prev + (delta * playbackSpeed);
            if (next >= duration) {
                setIsPlaying(false);
                return duration;
            }
            return next;
        });

        requestRef.current = requestAnimationFrame(animate);
    };

    // Sync UI with Current Time
    useEffect(() => {
        if (!currentSession || !currentSession.dataPoints.length) return;

        const sessionStart = currentSession.dataPoints[0].timestamp;
        const targetTime = sessionStart + currentTime;

        // Find closest data point
        const point = currentSession.dataPoints.find(p => p.timestamp >= targetTime) || currentSession.dataPoints[currentSession.dataPoints.length - 1];

        if (point) {
            // Scroll
            const container = document.getElementById('replay-scroll-container');
            if (container) {
                container.scrollTop = point.scrollY;
            }
        }
    }, [currentTime, currentSession]);

    // Render List if no session selected
    if (!sessionId) {
        return (
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Reading History</h1>
                <div className="grid gap-4">
                    {sessions.map(session => (
                        <Link key={session.id} to={`/replay/${session.id}`} className="card hover:border-[var(--accent)] transition-colors flex justify-between items-center">
                            <div>
                                <h3 className="font-bold text-lg">{session.bookTitle || 'Unknown Book'}</h3>
                                <div className="flex gap-4 text-sm text-[var(--text-secondary)] mt-1">
                                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {new Date(session.timestamp).toLocaleDateString()}</span>
                                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {new Date(session.timestamp).toLocaleTimeString()}</span>
                                </div>
                            </div>
                            <div className="text-[var(--accent)]">Replay →</div>
                        </Link>
                    ))}
                    {sessions.length === 0 && (
                        <div className="text-center text-[var(--text-secondary)] py-12">No reading sessions recorded yet.</div>
                    )}
                </div>
            </div>
        );
    }

    if (!currentSession) return <div className="text-center py-12">Loading session...</div>;

    // Current Metrics for Display
    const sessionStart = currentSession.dataPoints[0].timestamp;
    const targetTime = sessionStart + currentTime;
    const currentPoint = currentSession.dataPoints.find(p => p.timestamp >= targetTime) || currentSession.dataPoints[currentSession.dataPoints.length - 1];
    const metrics = currentPoint ? currentPoint.metrics : { attentionScore: 0, tirednessScore: 0, focusState: '-' };

    return (
        <div className="flex h-[calc(100vh-64px)] overflow-hidden">
            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12 lg:p-16 bg-[var(--bg-primary)] relative scroll-smooth" id="replay-scroll-container">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">{currentSession.bookTitle}</h1>
                    <div
                        className="prose prose-invert prose-lg max-w-none font-serif leading-relaxed opacity-80"
                        style={{ whiteSpace: 'pre-wrap' }}
                    >
                        {bookContent}
                    </div>
                </div>

                {/* Gaze Overlay (Simulated) */}
                <div className="fixed top-1/2 left-1/2 w-4 h-4 bg-[var(--accent)] rounded-full blur-sm pointer-events-none opacity-50 transform -translate-x-1/2 -translate-y-1/2" style={{
                    // We could animate this if we had gaze coordinates. 
                    // For now, it's just a static center indicator or we could map it if we had data.
                    display: 'none'
                }}></div>
            </div>

            {/* Sidebar / Controls */}
            <div className="w-80 border-l border-[var(--border)] bg-[var(--bg-secondary)] p-4 flex flex-col gap-6">
                <h2 className="text-xl font-bold text-[var(--accent)]">Replay Control</h2>

                <div className="space-y-4">
                    <div className="flex justify-center gap-4">
                        <button onClick={() => setPlaybackSpeed(1)} className={`px-3 py-1 text-sm ${playbackSpeed === 1 ? 'bg-[var(--accent)] text-white' : ''}`}>1x</button>
                        <button onClick={() => setPlaybackSpeed(2)} className={`px-3 py-1 text-sm ${playbackSpeed === 2 ? 'bg-[var(--accent)] text-white' : ''}`}>2x</button>
                        <button onClick={() => setPlaybackSpeed(4)} className={`px-3 py-1 text-sm ${playbackSpeed === 4 ? 'bg-[var(--accent)] text-white' : ''}`}>4x</button>
                    </div>

                    <div className="flex justify-center gap-4">
                        <button onClick={() => setIsPlaying(!isPlaying)} className="p-3 rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]">
                            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                        </button>
                    </div>

                    <div className="w-full bg-[var(--bg-primary)] h-2 rounded-full overflow-hidden">
                        <div className="bg-[var(--accent)] h-full" style={{ width: `${(currentTime / duration) * 100}%` }}></div>
                    </div>
                    <div className="text-center text-sm text-[var(--text-secondary)]">
                        {Math.floor(currentTime / 1000)}s / {Math.floor(duration / 1000)}s
                    </div>
                </div>

                <div className="border-t border-[var(--border)] pt-6 space-y-4">
                    <h3 className="font-bold">Recorded Metrics</h3>

                    <div className="bg-[var(--bg-primary)] p-3 rounded-lg border border-[var(--border)]">
                        <div className="text-sm text-[var(--text-secondary)] mb-1">Engagement</div>
                        <div className="h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                            <div className="h-full bg-[var(--success)] transition-all duration-300" style={{ width: `${metrics.attentionScore}%` }}></div>
                        </div>
                        <div className="text-right text-xs mt-1">{metrics.focusState}</div>
                    </div>

                    <div className="bg-[var(--bg-primary)] p-3 rounded-lg border border-[var(--border)]">
                        <div className="text-sm text-[var(--text-secondary)] mb-1">Tiredness</div>
                        <div className="h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                            <div className="h-full bg-[var(--warning)] transition-all duration-300" style={{ width: `${metrics.tirednessScore}%` }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Replay;
