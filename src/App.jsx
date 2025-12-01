import React from 'react';
import Subliminal from './components/Subliminal';
import { HeadGestureWorkbench } from './components/HeadGestureWorkbench';

function App() {
    // Lightweight routing without react-router:
    // - '/'           → main Subliminal view
    // - '/finetuning' → Finetuning Workbench
    let pathname = '/';
    if (typeof window !== 'undefined') {
        pathname = window.location.pathname || '/';
    }

    if (pathname.startsWith('/finetuning')) {
        return <HeadGestureWorkbench />;
    }

    return <Subliminal />;
}

export default App;
