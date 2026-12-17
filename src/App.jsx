import React, { Suspense, useEffect, useState } from 'react';
import Subliminal from './components/Subliminal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AnnotationStudio } from './components/studio/AnnotationStudio';
import { LandingPage } from './components/landing/LandingPage';

const OracleShowcase = React.lazy(() =>
    import('./components/oracle/OracleShowcase').then((m) => ({ default: m.OracleShowcase }))
);

const EpisodesStudio = React.lazy(() =>
    import('./components/episodes/EpisodesStudio').then((m) => ({ default: m.EpisodesStudio }))
);

/**
 * Resolve an in-app subfolder URL relative to Vite's BASE_URL
 * (e.g. '/subliminal/mirror/' in production Aruba build, '/mirror/' in local dev).
 */
export function appRouteUrl(subpath = '') {
    const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL)
        ? import.meta.env.BASE_URL
        : '/';
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    const cleanSub = String(subpath || '').replace(/^\/+/, '');
    return `${cleanBase}${cleanSub}`;
}

function AppContent() {
    // Subfolder routing (works both under /subliminal/<demo>/ on Aruba Apache and /<demo>/ locally,
    // plus #/<demo> hash fallback):
    // - '/'           -> Landing Page (Project overview & demos)
    // - '/mirror/'    -> The Mirror (Original core interface mimicking user non-verbal responses; /eye/ alias)
    // - '/oracle/'    -> Subliminal Oracle (Adaptive local-AI showcase)
    // - '/episodes/'  -> Episodes Finetuning Studio
    // - '/studio/'    -> Annotation Studio & Recorder
    const [locationState, setLocationState] = useState(() => ({
        pathname: typeof window !== 'undefined' ? (window.location.pathname || '/') : '/',
        hash: typeof window !== 'undefined' ? (window.location.hash || '') : ''
    }));

    useEffect(() => {
        if (typeof window === 'undefined') return undefined;
        const sync = () => {
            setLocationState({
                pathname: window.location.pathname || '/',
                hash: window.location.hash || ''
            });
        };
        window.addEventListener('hashchange', sync);
        window.addEventListener('popstate', sync);
        return () => {
            window.removeEventListener('hashchange', sync);
            window.removeEventListener('popstate', sync);
        };
    }, []);

    const { pathname, hash } = locationState;

    const matchRoute = (route) => {
        const cleanPath = pathname.replace(/\/+$/, '') || '/';
        return (
            cleanPath === route
            || cleanPath.endsWith(route)
            || cleanPath.includes(`${route}/`)
            || hash.startsWith(`#${route}`)
        );
    };

    if (matchRoute('/oracle')) {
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

    if (matchRoute('/mirror') || matchRoute('/eye')) {
        return <Subliminal />;
    }

    if (matchRoute('/studio')) {
        return <AnnotationStudio />;
    }

    return <LandingPage />;
}

function App() {
    return (
        <ErrorBoundary>
            <AppContent />
        </ErrorBoundary>
    );
}

export default App;
