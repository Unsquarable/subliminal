import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Activity, Eye, Heart as HeartIcon, Play } from 'lucide-react';

const Home = () => {
    // Hardcoded book for testing: Alice's Adventures in Wonderland
    const testBookId = 11; // Project Gutenberg ID

    return (
        <div className="min-h-screen bg-[var(--bg-primary)] p-8">
            <div className="max-w-6xl mx-auto space-y-12">
                {/* Hero Section */}
                <div className="text-center space-y-6 py-12">
                    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[var(--accent)] via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Immersive Reading
                    </h1>
                    <p className="text-xl text-[var(--text-secondary)] font-light max-w-2xl mx-auto">
                        AI-Powered Biometric Reading Experience with Real-time Analytics
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-8 space-y-4 elevation-1 hover:elevation-3 transition-all">
                        <div className="p-4 bg-gradient-to-br from-[var(--accent)] to-purple-600 rounded-2xl w-fit elevation-2">
                            <Eye className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="font-bold text-xl text-[var(--text-primary)]">Eye Tracking</h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                            Real-time gaze patterns and blink analysis using advanced computer vision
                        </p>
                    </div>

                    <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-8 space-y-4 elevation-1 hover:elevation-3 transition-all">
                        <div className="p-4 bg-gradient-to-br from-[var(--accent)] to-purple-600 rounded-2xl w-fit elevation-2">
                            <Activity className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="font-bold text-xl text-[var(--text-primary)]">Biometrics</h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                            Monitor engagement, tiredness, and focus with AI-powered metrics
                        </p>
                    </div>

                    <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-8 space-y-4 elevation-1 hover:elevation-3 transition-all">
                        <div className="p-4 bg-gradient-to-br from-[var(--accent)] to-purple-600 rounded-2xl w-fit elevation-2">
                            <HeartIcon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="font-bold text-xl text-[var(--text-primary)]">Session Replay</h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                            Review and analyze your reading patterns over time
                        </p>
                    </div>
                </div>

                {/* Test Book Card - Material Design Elevated Card */}
                <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-3xl p-10 space-y-8 elevation-3">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-gradient-to-br from-[var(--accent)] to-purple-600 rounded-2xl elevation-2">
                            <BookOpen className="w-12 h-12 text-white" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wide">Test Book</div>
                            <h2 className="text-3xl font-bold text-[var(--text-primary)]">Alice's Adventures in Wonderland</h2>
                            <p className="text-lg text-[var(--text-secondary)]">by Lewis Carroll</p>
                        </div>
                    </div>

                    <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                        Experience the full power of immersive reading with real-time biometric tracking.
                        Enable your webcam to unlock eye tracking, engagement analysis, and personalized reading insights.
                    </p>

                    {/* Material Design Button */}
                    <div className="flex gap-4">
                        <Link
                            to={`/read/${testBookId}`}
                            className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--accent)] text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all elevation-2"
                        >
                            <Play className="w-6 h-6" />
                            Start Reading Session
                        </Link>

                        <Link
                            to="/replay"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--bg-tertiary)] text-[var(--text-primary)] rounded-2xl font-bold text-lg border border-[var(--border)] hover:bg-[var(--border)] transition-all"
                        >
                            View Sessions
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
