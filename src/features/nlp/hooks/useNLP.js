import { useState, useEffect, useRef } from 'react';
import { nlpService } from '../nlpService';

export const useNLP = (text, index) => {
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        // Check cache immediately
        const cached = nlpService.getAnalysis(index);
        if (cached) {
            setAnalysis(cached);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    // Trigger analysis
                    analyze();
                    // Stop observing once triggered
                    observer.disconnect();
                }
            },
            { threshold: 0.1, rootMargin: '50px' } // Pre-load slightly before it comes into view
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        let isMounted = true;

        const analyze = async () => {
            if (!text) return;

            // Double check cache before starting async op
            const cached = nlpService.getAnalysis(index);
            if (cached) {
                if (isMounted) setAnalysis(cached);
                return;
            }

            setLoading(true);
            try {
                const result = await nlpService.analyzeParagraph(text, index);
                if (isMounted) {
                    setAnalysis(result);
                }
            } catch (err) {
                console.error(err);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        return () => {
            isMounted = false;
            observer.disconnect();
        };
    }, [text, index]);

    return { analysis, loading, elementRef };
};
