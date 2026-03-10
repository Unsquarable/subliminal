# Animation System Plan: RxJS-Based Declarative Architecture

## Overview

This plan outlines a hierarchical, declarative animation system using RxJS streams to combine multiple layers of analysis (mirroring → emotions → meaning → states) into unified animation parameters.

## Architecture Principles

### 1. Hierarchical Layers (Bottom to Top)

```
Layer 4: States (blinking/engaged/disengaged)
    ↓ combines with
Layer 3: Meaning (future)
    ↓ combines with
Layer 1: Emotions (1s+ sustained)
    ↓ combines with
Layer 0: Mirroring (base - eye landmarks, pupil, gaze, breathing)
```

**Note:** 
- Layer 1 (Movements) has been removed. Eye rolling can be detected as part of gaze patterns if needed in the future.
- Blinking is now in Layer 4 (States) for consistency with the hierarchy - it's a state change, not continuous mirroring.

### 2. Declarative Configuration

All animation behavior defined in JSON config:
- Layer definitions
- Blending rules
- Combination strategies
- Priority rules

### 3. RxJS Stream Processing

Use RxJS operators to:
- Buffer events in time windows
- Combine concurrent events
- Apply declarative rules
- Synthesize final parameters

## RxJS Stream Architecture

### Stream Flow

```
Face Detection (MediaPipe)
    ↓
[Observable] Analyzer Events (Subject per analyzer)
    ↓
[merge] Combined Analyzer Stream
    ↓
[bufferTime(150ms)] Time-Window Buffering
    ↓
[map] Event Grouping & Categorization
    ↓
[map] Layer 0: Mirroring Synthesis
    ↓
[map] Layer 1: Emotions Synthesis (with duration filter - 1s+)
    ↓
[map] Layer 3: Meaning Synthesis (future)
    ↓
[map] Layer 4: States Synthesis (engaged/disengaged)
    ↓
[map] Layer Combination (automatic merging)
    ↓
[map] Animation Config Application
    ↓
[distinctUntilChanged] Final Animation State
```

### Key RxJS Operators

1. **`merge()`** - Combine all analyzer event streams
2. **`bufferTime(windowMs)`** - Group events in time windows
3. **`map()`** - Transform events through each layer
4. **`filter()`** - Filter emotions by duration (1s+)
5. **`combineLatest()`** - Combine layer outputs
6. **`scan()`** - Accumulate state (for emotion duration tracking)
7. **`distinctUntilChanged()`** - Emit only when state changes
8. **`debounceTime()`** - Smooth rapid changes

## Declarative Configuration Structure

### animationConfig.json Structure

```json
{
    "layers": {
      "mirroring": {
        "priority": 0,
        "alwaysActive": true,
        "parameters": {
          "eyelidOpenness": "from_blink_analyzer",
          "pupilDilation": "from_pupil_analyzer",
          "gazeX": "from_gaze_analyzer",
          "gazeY": "from_gaze_analyzer",
          "breathingRate": "from_breathing_analyzer",
          "breathingPhase": "from_breathing_analyzer"
        }
      },
      "emotions": {
        "priority": 1,
        "minDuration": 1000,
        "minConfidence": 0.6,
        "blendMode": "lerp",
        "blendFactor": 0.7
      },
      "meaning": {
        "priority": 3,
        "future": true
      },
      "states": {
        "priority": 4,
        "states": {
          "blinking": {
            "modifies": true,
            "priority": "highest",
            "description": "Eye closure - overrides all other layers",
            "parameters": {
              "eyelidOpenness": 0.0,
              "upperEyelid": 0.5,
              "lowerEyelid": 0.5,
              "blendMode": "override"
            }
          },
          "engaged": {
            "modifies": false,
            "description": "Normal active state - no modifications"
          },
          "disengaged": {
            "modifies": true,
            "description": "Eyes wander randomly (bored behavior)",
            "parameters": {
              "wanderGaze": true,
              "wanderInterval": 2000
            }
          }
        }
      }
    },
    "blending": {
      "strategies": {
        "mirroring_base": {
          "mode": "override",
          "description": "Mirroring is always the base"
        },
        "emotions_modify": {
          "mode": "lerp",
          "factor": 0.7,
          "description": "Emotions modify but don't override (70% emotion, 30% base)"
        },
        "states_override": {
          "mode": "override",
          "description": "States can override gaze (disengaged = wandering)"
        },
        "combinations": {
          "note": "Combinations are NOT predefined! They are automatically computed by merging active layer descriptors using hierarchy and blend modes."
        }
      }
    },
  "animations": {
    "blink": {
      "layer": "mirroring",
      "priority": 100,
      "parameters": {
        "eyelidOpenness": 0.0,
        "blendMode": "override"
      }
    },
    "emotions": {
      "tired": {
        "layer": "emotions",
        "priority": 50,
        "parameters": {
          "upperEyelid": 0.35,
          "lowerEyelid": 0.5,
          "blendMode": "lerp",
          "combineWithMovements": true
        }
      }
    }
  }
}
```

## Implementation Plan

### Phase 1: RxJS Stream Setup

**File: `src/orchestration/LayeredOrchestrator.js`**

```javascript
class LayeredOrchestrator {
  constructor(config) {
    // Create streams for each layer
    this.mirroringStream = new Subject();
    this.movementsStream = new Subject();
    this.emotionsStream = new Subject();
    this.meaningStream = new Subject();
    
    // Combined stream with time-window buffering
    this.combinedStream = merge(
      this.mirroringStream,
      this.movementsStream,
      this.emotionsStream,
      this.meaningStream
    ).pipe(
      bufferTime(config.timeWindow || 150),
      filter(buffer => buffer.length > 0)
    );
    
    // Process through layers
    this.processedStream = this.combinedStream.pipe(
      map(events => this.processLayer0_Mirroring(events)),
      map(layer0 => this.processLayer1_Emotions(layer0, events)),
      map(([layer0, layer1]) => this.processLayer3_Meaning(layer0, layer1, events)),
      map(([layer0, layer1, layer3]) => this.processLayer4_States(layer0, layer1, layer3, events)),
      map(layers => this.combineLayers(layers, config)),
      distinctUntilChanged((prev, curr) => 
        JSON.stringify(prev.parameters) === JSON.stringify(curr.parameters)
      )
    );
  }
}
```

### Phase 2: Layer Processors

#### Layer 0: Mirroring (Base)

**Always active, provides foundation - direct mirroring of eye landmarks and physiological signals**

```javascript
processLayer0_Mirroring(events) {
  // Extract mirroring events
  const blinkEvents = events.filter(e => e.type === 'blink_state');
  const gazeEvents = events.filter(e => e.type === 'gaze');
  const pupilEvents = events.filter(e => e.type === 'pupil_dilation');
  const breathingEvents = events.filter(e => e.type === 'breathing');
  
  return {
    layer: 'mirroring',
    parameters: {
      // Eye landmarks mirroring
      eyelidOpenness: this.extractEyelidOpenness(blinkEvents),  // From blendshapes
      isBlinking: this.extractBlinkState(blinkEvents),          // Special case of mirroring
      gazeX: this.extractGazeX(gazeEvents),                    // From iris landmarks
      gazeY: this.extractGazeY(gazeEvents),                    // From iris landmarks
      rawGazeX: this.extractRawGazeX(gazeEvents),
      rawGazeY: this.extractRawGazeY(gazeEvents),
      
      // Pupil mirroring
      pupilDilation: this.extractPupilDilation(pupilEvents),   // From iris landmarks
      
      // Breathing mirroring (for pulsing animation)
      breathingRate: this.extractBreathingRate(breathingEvents), // From nose tip movement
      breathingPhase: this.extractBreathingPhase(breathingEvents) // 0-1, for pulsing
    },
    active: true
  };
}
```

#### Layer 1: Emotions

**Only when sustained 1s+, uses RxJS scan for duration tracking**

```javascript
processLayer2_Emotions(layer0, layer1, events) {
  const emotionEvents = events.filter(e => e.type === 'emotion');
  
  if (emotionEvents.length === 0) {
    return { layer: 'emotions', parameters: { emotion: 'neutral' }, active: false };
  }
  
  const latest = emotionEvents[emotionEvents.length - 1];
  
  // Use scan to track emotion duration
  const emotionState = emotionEvents.reduce((state, event) => {
    if (event.data.emotion === state.currentEmotion) {
      return {
        ...state,
        duration: event.timestamp - state.startTime,
        confidence: event.data.confidence
      };
    } else {
      return {
        currentEmotion: event.data.emotion,
        startTime: event.timestamp,
        duration: 0,
        confidence: event.data.confidence
      };
    }
  }, { currentEmotion: 'neutral', startTime: 0, duration: 0, confidence: 0 });
  
  const minDuration = 1000; // 1 second
  const minConfidence = 0.6;
  
  return {
    layer: 'emotions',
    parameters: {
      emotion: emotionState.currentEmotion,
      confidence: emotionState.confidence,
      duration: emotionState.duration
    },
    active: emotionState.duration >= minDuration && 
            emotionState.confidence >= minConfidence &&
            emotionState.currentEmotion !== 'neutral'
  };
}
```

### Phase 3: Declarative Layer Combination

**File: `src/animations/LayerCombiner.js`**

```javascript
class LayerCombiner {
  constructor(config) {
    this.config = config;
  }
  
  combineLayers(layers, timestamp) {
    const { mirroring, emotions, meaning, states } = layers;
    const blending = this.config.blending;
    
    // Start with mirroring as base
    let params = {
      ...mirroring.parameters,
      upperEyelid: this.calculateUpperEyelid(mirroring.parameters),
      lowerEyelid: this.calculateLowerEyelid(mirroring.parameters),
      pupilScale: this.calculatePupilScale(mirroring.parameters)
    };
    
    // Apply emotions (modify but don't override)
    if (emotions.active) {
      params = this.applyEmotions(params, emotions.parameters, blending);
    }
    
    // Apply meaning (future)
    if (meaning.active) {
      params = this.applyMeaning(params, meaning.parameters);
    }
    
    // Apply states (engaged/disengaged)
    if (states.active) {
      params = this.applyStates(params, states.parameters, blending);
    }
    
    return params;
  }
  
  applyEmotions(params, emotions, blending) {
    const emotionConfig = this.config.animations.emotions[emotions.emotion];
    if (!emotionConfig) return params;
    
    const strategy = blending.strategies.emotions_modify;
    const factor = strategy.factor || 0.7;
    
    // NO combination checking - just merge descriptors using blend mode
    // Movements already applied (additive), now apply emotions (lerp)
    // This automatically creates any combination!
    
    // Standard emotion application (lerp with base from mirroring + movements)
    if (emotionConfig.parameters.upperEyelid !== undefined) {
      // Lerp between current (which includes mirroring + movements) and emotion target
      params.upperEyelid = params.upperEyelid * (1 - factor) + 
                          emotionConfig.parameters.upperEyelid * factor;
    }
    
    if (emotionConfig.parameters.lowerEyelid !== undefined) {
      params.lowerEyelid = params.lowerEyelid * (1 - factor) + 
                          emotionConfig.parameters.lowerEyelid * factor;
    }
    
    // Pupil scale from emotions (multiplicative)
    if (emotionConfig.parameters.pupilScale !== undefined) {
      params.pupilScale = params.pupilScale * emotionConfig.parameters.pupilScale;
    }
    
    return params;
  }
  
  applyStates(params, states, blending) {
    if (states.state === 'blinking') {
      // Blinking: override everything (highest priority)
      params.isBlinking = true;
      params.eyelidOpenness = 0.0;
      params.upperEyelid = 0.5;
      params.lowerEyelid = 0.5;
    } else if (states.state === 'disengaged') {
      // Disengaged state: override gaze with wandering
      params.isDisengaged = true;
      params.wanderGaze = true;
      // Component will handle random gaze targets every 2s
    } else {
      // Engaged: doesn't modify anything
      params.isDisengaged = false;
      params.wanderGaze = false;
      params.isBlinking = false;
    }
    return params;
  }
  
  // NO findCombination() or applyCombination() methods!
  // All combinations happen automatically through layer merging:
  // 1. Layer 0 (mirroring): provides base descriptors
  // 2. Layer 1 (emotions): modifies base (lerp blend)
  // 3. Layer 3 (meaning): future modifications
  // 4. Layer 4 (states): can override gaze (disengaged = wandering)
  // Result: Any combination computed automatically!
}
```

### Phase 4: Animation Config Application

**File: `src/animations/LayeredAnimationSynthesizer.js`**

```javascript
class LayeredAnimationSynthesizer {
  constructor(config) {
    this.config = config;
    this.combiner = new LayerCombiner(config);
  }
  
  synthesize(layeredResult) {
    const { layers, timestamp } = layeredResult;
    
    // Combine layers using declarative rules
    const finalParams = this.combiner.combineLayers(layers, timestamp);
    
    // Apply animation configs
    const animationsToApply = this.selectAnimations(layers, finalParams);
    
    // Apply in priority order
    animationsToApply.forEach(anim => {
      this.applyAnimationConfig(finalParams, anim);
    });
    
    return {
      parameters: finalParams,
      layers: layers,
      activeAnimations: this.getActiveAnimations(layers),
      timestamp
    };
  }
  
  selectAnimations(layers, params) {
    const animations = [];
    
    // Blink (always highest priority if active)
    if (params.isBlinking) {
      animations.push({
        id: 'blink',
        config: this.config.animations.blink,
        priority: 100
      });
    }
    
    // Emotions (if sustained)
    if (layers.emotions.active) {
      const emotionAnim = this.config.animations.emotions[layers.emotions.parameters.emotion];
      if (emotionAnim) {
        animations.push({
          id: `emotion:${layers.emotions.parameters.emotion}`,
          config: emotionAnim,
          priority: emotionAnim.priority || 50
        });
      }
    }
    
    return animations.sort((a, b) => b.priority - a.priority);
  }
}
```

## Key Design Decisions

### 1. Why RxJS?

- **Time-window buffering**: `bufferTime()` groups concurrent events
- **State accumulation**: `scan()` tracks emotion duration
- **Stream composition**: `merge()`, `combineLatest()` combine layers
- **Reactive updates**: Automatic propagation of changes
- **Backpressure handling**: Built-in flow control

### 2. Why Declarative Config?

- **No code changes** for new animations
- **Easy experimentation** with different blending strategies
- **Combination rules** defined in config (e.g., tired + eyeRoll)
- **Version control friendly** (JSON diffs)
- **Runtime configurable** (can reload without restart)

### 3. Layer Combination Strategy

- **Layer 0 (Mirroring)**: Always active, provides foundation
- **Layer 1 (Emotions)**: Modify but don't override (70% emotion, 30% base via lerp)
- **Layer 3 (Meaning)**: Future - semantic understanding
- **Layer 4 (States)**: Highest priority - blinking overrides everything, disengaged overrides gaze, engaged = no changes
- **Automatic Merging**: All combinations computed automatically - NO predefined rules!

### 4. Example: Tired + Narrow Eyelids (Automatic Combination)

```
1. Layer 0 (Mirroring): 
   - eyelidOpenness = 0.3 (narrow from blendshapes)
   - gazeY = 0.6
   - breathingPhase = 0.7
   - Maps to: upperEyelid = 0.125 (from openness)

2. Layer 1 (Emotions): 
   - tired emotion active (sustained 1s+)
   - Descriptor: upperEyelid = 0.35
   - Applies lerp blend: upperEyelid = lerp(0.125, 0.35, 0.7) = 0.2825

3. Layer 4 (States):
   - state = 'engaged' (face detected)
   - No modifications (engaged doesn't change anything)

4. Final Result (automatic merge):
   - upperEyelid: 0.2825 (narrow tired eyes)
   - gazeY: 0.6 (from mirroring)
   - breathingPhase: 0.7 (for pulsing)
   - Result: Narrow tired eyes with natural gaze and breathing pulse
   
NO PREDEFINED COMBINATION RULE NEEDED!
All computed from descriptors + hierarchy + blend modes
```

### 5. Example: Disengaged State (Wandering)

```
1. Layer 0 (Mirroring): 
   - No face detected for > 1s
   - Default values: gazeX = 0.5, gazeY = 0.5

2. Layer 1 (Emotions):
   - No active emotions

3. Layer 4 (States):
   - state = 'disengaged'
   - Sets: wanderGaze = true, isDisengaged = true

4. Final Result:
   - Component handles wandering (random gaze every 2s)
   - Result: Eyes wander around screen (bored behavior)
```

## Implementation Steps

1. **Create LayeredOrchestrator** with RxJS streams
2. **Implement layer processors** (mirroring, movements, emotions)
3. **Create LayerCombiner** with declarative rules
4. **Update animationConfig.json** with layer definitions
5. **Create LayeredAnimationSynthesizer** to apply configs
6. **Update hook** to use new orchestrator
7. **Test combinations** (tired + eyeRoll, etc.)

## Benefits

- **Maintainable**: Clear separation of layers
- **Extensible**: Easy to add new movements/emotions
- **Declarative**: Behavior in config, not code
- **Combinable**: Natural handling of complex states
- **Performant**: RxJS handles async efficiently
- **Testable**: Each layer can be tested independently

