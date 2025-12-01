import React from 'react';
import Subliminal from './components/Subliminal';
import { HeadGestureWorkbench } from './components/HeadGestureWorkbench';

function App() {
    // Lightweight routing without react-router:
    // - '/'  → main Subliminal view
    // - '/workbench/head-gestures' → head gesture workbench
    let pathname = '/';
    if (typeof window !== 'undefined') {
        pathname = window.location.pathname || '/';
    }

    if (pathname.startsWith('/workbench/head-gestures')) {
        return <HeadGestureWorkbench />;
    }

    return <Subliminal />;
}

export default App;
