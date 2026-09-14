import React from 'react';
import Subliminal from './components/Subliminal';
import { HeadGestureWorkbench } from './components/HeadGestureWorkbench';
import { SimpleEyeToggle } from './components/SimpleEyeToggle';
import { SimpleCameraEyeToggle } from './components/SimpleCameraEyeToggle';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AnnotationStudio } from './components/studio/AnnotationStudio';

function AppContent() {
    // Lightweight routing (supports both pathname and hash for hosts like Aruba):
    // - '/'                 → main Subliminal view
    // - '/finetuning' or '#/finetuning' → Finetuning Workbench
    // - '/studio' or '#/studio'         → Annotation Studio
    // - '/simple-eye' or '#/simple-eye' → Minimal DynamicEye
    // - '/simple-camera' or '#/simple-camera' → Minimal SubliminalEye
    let pathname = '/';
    let hash = '';
    if (typeof window !== 'undefined') {
        pathname = window.location.pathname || '/';
        hash = window.location.hash || '';
    }

    const matchRoute = (route) => pathname.startsWith(route) || hash.startsWith(`#${route}`);

    if (matchRoute('/finetuning')) {
        return <HeadGestureWorkbench />;
    }

    if (matchRoute('/studio')) {
        return <AnnotationStudio />;
    }

    if (matchRoute('/simple-eye')) {
        return <SimpleEyeToggle />;
    }

    if (matchRoute('/simple-camera')) {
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
