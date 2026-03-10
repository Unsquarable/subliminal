import React, { Component } from 'react';
import { debugError } from '../utils/debug';

export class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        debugError('ErrorBoundary', 'Caught an error:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex flex-col items-center justify-center w-full h-screen bg-gray-900 text-white p-6 font-sans">
                    <h2 className="text-2xl text-red-500 font-bold mb-4">Something went wrong</h2>
                    <p className="mb-6 text-gray-300">The application encountered an unexpected error.</p>
                    <button
                        className="px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-all"
                        onClick={() => window.location.reload()}
                    >
                        Reload Application
                    </button>
                    {import.meta.env?.DEV && (
                        <pre className="mt-8 p-4 bg-black/50 rounded-lg text-red-400 text-sm overflow-auto max-w-3xl w-full">
                            {this.state.error?.toString()}
                        </pre>
                    )}
                </div>
            );
        }

        return this.props.children;
    }
}
