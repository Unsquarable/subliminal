import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Subliminal from './components/Subliminal';
import SubliminalRefactored from './components/Subliminal.refactored';

function Navigation() {
    const location = useLocation();
    const isNew = location.pathname === '/new';

    return (
        <nav className="fixed top-4 left-4 z-50 flex gap-2">
            <Link
                to="/"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    !isNew
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
            >
                Legacy System
            </Link>
            <Link
                to="/new"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isNew
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
            >
                Modular System
            </Link>
        </nav>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Navigation />
            <Routes>
                <Route path="/" element={<Subliminal />} />
                <Route path="/new" element={<SubliminalRefactored />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
