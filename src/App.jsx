import React, { Suspense } from 'react';
import Subliminal from './components/Subliminal';
import { HeadGestureWorkbench } from './components/HeadGestureWorkbench';
import { SimpleEyeToggle } from './components/SimpleEyeToggle';
import { SimpleCameraEyeToggle } from './components/SimpleCameraEyeToggle';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AnnotationStudio } from './components/studio/AnnotationStudio';

const OracleShowcase = React.lazy(() =>
    import('./components/oracle/OracleShowcase').then((m) => ({ default: m.OracleShowcase }))
);

const EpisodesStudio = React.lazy(() =>
    import('./components/episodes/EpisodesStudio').then((m) => ({ default: m.EpisodesStudio }))
);

function AppContent() {
    // Lightweight routing (supports both pathname and hash for hosts like Aruba):
    // - '/' or '/oracle' or '#/oracle'  → Subliminal Oracle (Main Showcase View)
    // - '/eye' or '#/eye'               → Classic / Multi-Person Subliminal Eye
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

    if (matchRoute('/episodes')) {
        return (
            <Suspense
                fallback={
                    <div className="w-screen h-screen bg-[#07070c] text-white/70 flex items-center justify-center text-sm">
                        Loading Episodes Finetuning Studio...
                    </div>
                }
            >
                <EpisodesStudio />
            </Suspense>
        );
    }

    if (matchRoute('/eye')) {
        return <Subliminal />;
    }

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

    return (
        <Suspense
            fallback={
                <div className="w-screen h-screen bg-[#07070c] text-white/70 flex items-center justify-center text-sm">
                    Loading Subliminal Oracle...
                </div>
            }
        >
            <OracleShowcase />
        </Suspense>
    );
}

function App() {
    return (
        <ErrorBoundary>
            <AppContent />
        </ErrorBoundary>
    );
}

export default App;
