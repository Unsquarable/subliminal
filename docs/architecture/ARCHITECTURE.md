# Modular Architecture Documentation

## Overview

The subliminal eye project has been refactored to use a modular analyzer architecture with RxJS orchestration and declarative animation configuration. This improves maintainability, resilience, and expandability.

## Architecture Components

### 1. Analyzers (`src/analyzers/`)

Each computer vision analysis technique is now a separate, independent module:

- **`EmotionAnalyzer`** - Detects emotions from face blendshapes
- **`BlinkAnalyzer`** - Detects blinks and calculates blink rate
- **`GazeAnalyzer`** - Estimates gaze position and handles calibration
- **`PupilAnalyzer`** - Detects pupil dilation (geometric + blendshape methods)
- **`BreathingAnalyzer`** - Estimates breathing rate and phase
- **`AttentionAnalyzer`** - Calculates attention, tiredness, and stress levels

All analyzers extend the base `Analyzer` class which provides:
- Event emission via RxJS Subjects
- Error handling and recovery
- Enable/disable functionality
- Lifecycle management

### 2. Orchestration Layer (`src/orchestration/`)

- **`EventOrchestrator`** - Combines events from all analyzers using RxJS time-window buffering (default 150ms)
- **`EventSynthesizer`** - Prioritizes and combines events into unified animation parameters

### 3. Animation System (`src/animations/`)

- **`animationConfig.json`** - Declarative configuration for all animations
- **`AnimationSynthesizer`** - Interprets config and generates final animation parameters
- **`loadConfig.js`** - Handles loading animation configuration

### 4. Type Definitions (`src/types/`)

JSDoc type definitions for better IDE support:
- `analyzer.js` - Analyzer event types
- `animation.js` - Animation parameter types
- `orchestration.js` - Orchestrator event types

## Usage

### Using the Refactored System

The refactored system is available through:

```javascript
import { useSubliminalRefactored } from './hooks/useSubliminal.refactored.js';

function App() {
    const { animationState, metrics, ... } = useSubliminalRefactored({
        initialIsCameraOn: true,
        analysisFrequency: 30
    });

    // animationState contains pre-computed animation parameters
    // metrics contains backward-compatible metric format
}
```

### Backward Compatibility

The original `MetricsEngine` and `useSubliminal` hook remain unchanged and functional. The new system runs alongside it, allowing gradual migration.

## Adding New Analyzers

To add a new analyzer:

1. Create a new analyzer class extending `Analyzer`:

```javascript
import { Analyzer } from '../base/Analyzer.js';

export class MyNewAnalyzer extends Analyzer {
    constructor(options = {}) {
        super('my_analyzer', options);
        // Initialize state
    }

    async process(faceResult, timestamp) {
        // Process face result
        // Emit events using this.emitEvent()
    }
}
```

2. Register it in `AnalyzerManager.js`:

```javascript
const myAnalyzer = new MyNewAnalyzer();
this.registerAnalyzer(myAnalyzer);
```

3. Add animation configuration in `animationConfig.json` if needed.

## Benefits

- **Maintainability**: Each analyzer is isolated and testable
- **Resilience**: Analyzer failures don't crash the system
- **Expandability**: Easy to add new CV techniques
- **Flexibility**: Animation behavior configurable via JSON
- **Performance**: Analyzers can run in parallel, RxJS handles coordination

## Migration Path

1. The refactored system is available but not yet the default
2. Test with `useSubliminalRefactored` hook
3. Gradually migrate components
4. Once stable, switch default implementation

