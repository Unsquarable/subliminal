import { pipeline, env } from '@xenova/transformers';

// Skip local model checks since we're running in browser
env.allowLocalModels = false;
env.useBrowserCache = true;

class NLPService {
    constructor() {
        this.sentimentPipeline = null;
        this.topicPipeline = null;
        this.nerPipeline = null;
        this.loadingPromise = null;
        this.resultsCache = new Map(); // Indexed data structure
    }

    async loadModels() {
        if (this.loadingPromise) return this.loadingPromise;

        this.loadingPromise = (async () => {
            try {
                console.log('Loading NLP models...');

                // Load sentiment analysis model
                this.sentimentPipeline = await pipeline('sentiment-analysis', 'Xenova/distilbert-base-uncased-finetuned-sst-2-english');

                // Load zero-shot classification model for topics, concepts, actions
                this.topicPipeline = await pipeline('zero-shot-classification', 'Xenova/mobilebert-uncased-mnli');

                // Load NER model
                this.nerPipeline = await pipeline('token-classification', 'Xenova/bert-base-NER');

                console.log('NLP models loaded successfully');
            } catch (error) {
                console.error('Error loading NLP models:', error);
                this.loadingPromise = null; // Reset on error so we can try again
                throw error;
            }
        })();

        return this.loadingPromise;
    }

    async analyzeParagraph(text, index) {
        if (!text || text.trim().length < 10) return null;

        // Check cache first
        if (this.resultsCache.has(index)) {
            return this.resultsCache.get(index);
        }

        // Ensure models are loaded
        if (!this.sentimentPipeline || !this.topicPipeline || !this.nerPipeline) {
            await this.loadModels();
        }

        try {
            // Define candidate labels for concepts and actions
            const conceptLabels = ['philosophy', 'science', 'history', 'nature', 'technology', 'emotion', 'fantasy', 'mythology'];
            const actionLabels = ['action', 'dialogue', 'description', 'reflection', 'movement'];

            // Run analyses in parallel
            const [sentimentResult, emotionResult, conceptResult, actionResult, nerResult] = await Promise.all([
                this.sentimentPipeline(text),
                this.topicPipeline(text, ['joy', 'sadness', 'anger', 'fear', 'love', 'surprise'], { multi_label: false }),
                this.topicPipeline(text, conceptLabels, { multi_label: true }),
                this.topicPipeline(text, actionLabels, { multi_label: false }),
                this.nerPipeline(text)
            ]);

            // Process NER results to extract unique names
            const names = [...new Set(nerResult
                .filter(entity => entity.entity_group === 'PER')
                .map(entity => entity.word)
            )];

            // Calculate metrics
            const complexity = this.calculateComplexity(text);
            const readingTime = this.calculateReadingTime(text);
            const cognitiveLoad = this.calculateCognitiveLoad(text, complexity, names.length);

            const result = {
                sentiment: sentimentResult[0],
                emotion: { label: emotionResult.labels[0], score: emotionResult.scores[0] },
                topics: conceptResult.labels.slice(0, 3), // Top 3 concepts
                action: actionResult.labels[0],
                names,
                complexity,
                readingTime,
                cognitiveLoad
            };

            // Store in cache
            this.resultsCache.set(index, result);

            return result;
        } catch (error) {
            console.error('Error analyzing paragraph:', error);
            return null;
        }
    }

    calculateReadingTime(text) {
        const words = text.trim().split(/\s+/).length;
        const wpm = 200; // Average reading speed
        const seconds = Math.ceil((words / wpm) * 60);
        return seconds;
    }

    calculateCognitiveLoad(text, complexity, entityCount) {
        // Heuristic for cognitive load (0-100)
        // Factors: Complexity score, sentence length, number of entities
        const words = text.trim().split(/\s+/).length;
        const sentences = text.split(/[.!?]+/).length;
        const avgSentenceLength = words / (sentences || 1);

        // Normalize factors
        const complexityFactor = Math.min(100, (complexity.score + 10) * 2); // Flesch score usually -10 to 100+
        const lengthFactor = Math.min(100, avgSentenceLength * 2);
        const entityFactor = Math.min(100, entityCount * 10);

        const load = (complexityFactor * 0.4) + (lengthFactor * 0.4) + (entityFactor * 0.2);

        let level = 'Low';
        if (load > 40) level = 'Medium';
        if (load > 70) level = 'High';

        return { score: Math.round(load), level };
    }

    getAnalysis(index) {
        return this.resultsCache.get(index);
    }

    calculateComplexity(text) {
        // Flesch-Kincaid Grade Level approximation
        const words = text.trim().split(/\s+/).length;
        const sentences = text.split(/[.!?]+/).length;
        const syllables = this.countSyllables(text);

        if (words === 0 || sentences === 0) return { score: 0, level: 'Unknown' };

        const score = 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59;

        let level = 'Medium';
        if (score < 5) level = 'Very Easy';
        else if (score < 8) level = 'Easy';
        else if (score < 12) level = 'Medium';
        else if (score < 16) level = 'Hard';
        else level = 'Very Hard';

        return { score: score.toFixed(1), level };
    }

    countSyllables(text) {
        // Very basic syllable counter
        return text.toLowerCase().split(/[^a-z]/).filter(w => w.length > 0).reduce((acc, word) => {
            word = word.toLowerCase();
            if (word.length <= 3) return acc + 1;
            word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
            word = word.replace(/^y/, '');
            const syllables = word.match(/[aeiouy]{1,2}/g);
            return acc + (syllables ? syllables.length : 1);
        }, 0);
    }
}

export const nlpService = new NLPService();
