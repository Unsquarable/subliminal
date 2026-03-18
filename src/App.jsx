import React from 'react';
import Subliminal from './components/Subliminal';
import { HeadGestureWorkbench } from './components/HeadGestureWorkbench';
import { SimpleEyeToggle } from './components/SimpleEyeToggle';
import { SimpleCameraEyeToggle } from './components/SimpleCameraEyeToggle';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AnnotationStudio } from './components/studio/AnnotationStudio';

function AppContent() {
    // Lightweight routing without react-router:
    // - '/'                 → main Subliminal view
    // - '/finetuning'       → Finetuning Workbench
    // - '/simple-eye'       → Minimal DynamicEye + external button (no camera)
    // - '/simple-camera'    → Minimal SubliminalEye + external button (with camera)
    let pathname = '/';
    if (typeof window !== 'undefined') {
        pathname = window.location.pathname || '/';
    }

    if (pathname.startsWith('/finetuning')) {
        return <HeadGestureWorkbench />;
    }

    if (pathname.startsWith('/studio')) {
        return <AnnotationStudio />;
    }

    if (pathname.startsWith('/simple-eye')) {
        return <SimpleEyeToggle />;
    }

    if (pathname.startsWith('/simple-camera')) {
        return <SimpleCameraEyeToggle />;
    }

    return <Subliminal />;
}

function App() {
    return (
        <ErrorBoundary>
            <AppContent />
        </ErrorBoundary>
    );
}

export default App;
