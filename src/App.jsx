import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Subliminal from './components/Subliminal';
import SubliminalRefactored from './components/Subliminal.refactored';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<SubliminalRefactored />} />
                <Route path="/old" element={<Subliminal />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
