import { useState, useEffect } from 'react';
import { metricsEngine } from '../services/metrics/engine';

export const useSubliminal = () => {
    const [metrics, setMetrics] = useState(metricsEngine.state);

    useEffect(() => {
        // Subscribe to metric updates
        const unsubscribe = metricsEngine.on((newMetrics) => {
            setMetrics(newMetrics);
        });

        // Initial state sync
        setMetrics(metricsEngine.state);

        return () => {
            unsubscribe();
        };
    }, []);

    return metrics;
};
