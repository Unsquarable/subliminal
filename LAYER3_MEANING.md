# Layer 3: Meaning - Head Gesture Recognition

## Overview

Layer 3 implements **head gesture recognition** to interpret semantic meanings from head movements. When you nod or shake your head, the dynamic eye responds with appropriate animations (blink for "yes", double blink for "no").

## Architecture

### Components

1. **HeadGestureAnalyzer** (`src/analyzers/gesture/HeadGestureAnalyzer.js`)
   - Extends base `Analyzer` class
   - Processes face landmarks to detect head gestures
   - Emits `meaning` events to the orchestrator

2. **HeadPoseTracker** (`src/services/gestures/headPoseTracker.js`)
   - Extracts 3D head orientation (pitch, yaw, roll) from MediaPipe landmarks
   - Calculates head rotation angles and velocity

3. **GestureDetector** (`src/services/gestures/gestureDetector.js`)
   - Analyzes temporal patterns from head pose history
   - Detects gesture types: vertical nod, horizontal shake, head tilt, etc.
   - Uses circular buffer to track pose history (2 seconds)

4. **CulturalMapper** (`src/services/gestures/culturalMapper.js`)
   - Interprets gestures as semantic meanings
   - Handles cultural variations (e.g., nod = yes in most cultures, no in Bulgaria)
   - Uses behavioral observation, not appearance-based assumptions

### Data Flow

```
Face Detection (MediaPipe)
    ↓
HeadGestureAnalyzer.process()
    ↓
HeadPoseTracker.extractPose() → { pitch, yaw, roll, velocity }
    ↓
GestureDetector.processFrame() → { type, confidence, speed, ... }
    ↓
CulturalMapper.interpret() → { meaning, ambiguous, ... }
    ↓
HeadGestureAnalyzer.emitEvent({ type: 'meaning', data: {...} })
    ↓
EventOrchestrator (buffers in 50ms window)
    ↓
LayeredEventSynthesizer.getMeaningLayer() → Layer 3 data
    ↓
LayeredEventSynthesizer.combineLayers() → Animation parameters with meaning
    ↓
AnimationSynthesizer.synthesize() → Applies meaning animations
    ↓
DynamicEyeLogo → Renders eye response
```

## Supported Gestures

### Currently Implemented

| Gesture | Meaning | Animation | Detection Threshold |
|---------|---------|-----------|-------------------|
| **Vertical Nod** | `yes` | Single blink (800ms) | 3° amplitude, 0.5-3.0 Hz frequency |
| **Horizontal Shake** | `no` | Double blink (400ms each, 400ms interval) | 2.5° amplitude, 0.5-4.0 Hz frequency |

### Detection Parameters

**Vertical Nod:**
- Minimum amplitude: 3 degrees
- Frequency range: 0.5-3.0 Hz
- Minimum oscillations: 1
- Confidence threshold: 0.3

**Horizontal Shake:**
- Minimum amplitude: 2.5 degrees (with 0.5° tolerance)
- Frequency range: 0.5-4.0 Hz
- Minimum oscillations: 1 (2+ preferred, but large amplitudes compensate)
- Confidence threshold: 0.3

## Animation Responses

### Yes (Vertical Nod)
- **Action**: Single blink
- **Duration**: 800ms
- **Intensity**: 0.8
- **Blend Mode**: Override

### No (Horizontal Shake)
- **Action**: Double blink
- **Duration**: 400ms per blink
- **Interval**: 400ms between blinks
- **Intensity**: 0.7
- **Blend Mode**: Override

Animations are defined in `src/animations/animationConfig.json` under `meaning` section.

## Configuration

### HeadGestureAnalyzer Options

```javascript
{
  enabled: true,
  priority: 60, // Higher than emotions (50) but lower than states (100)
  minConfidence: 0.3, // Minimum confidence to emit events
  cooldown: 400, // ms between gesture detections (prevents duplicates)
  sensitivity: 0.7 // Gesture detection sensitivity
}
```

### Gesture Detection Thresholds

Thresholds are configured in `GestureDetector` constructor:

```javascript
{
  verticalNod: {
    minAmplitude: 3,     // degrees
    maxAmplitude: 40,    // degrees
    minOscillations: 1,
    minFrequency: 0.5,   // Hz
    maxFrequency: 3.0    // Hz
  },
  horizontalShake: {
    minAmplitude: 2.5,   // degrees (with 0.5° tolerance)
    maxAmplitude: 50,
    minOscillations: 1,
    minFrequency: 0.5,
    maxFrequency: 4.0
  }
}
```

## Layer Integration

### Layer Hierarchy

```
Layer 4: States (highest priority - blinking overrides everything)
    ↓ merges with
Layer 3: Meaning (head gesture responses)
    ↓ merges with
Layer 1: Emotions (1s+ sustained)
    ↓ merges with
Layer 0: Mirroring (base - always active)
```

### Priority & Blending

- **Priority**: 60 (higher than emotions, lower than states)
- **Blend Mode**: Override (temporary, short duration)
- **Duration**: 200-1200ms (defined per meaning in animation config)
- **Activation**: Requires confidence >= 0.3 and valid meaning

### Layer Toggling

Layer 3 can be toggled on/off via the `LayerDebugMenu` component. When disabled, all `meaning` events are filtered out at the orchestrator level.

## Cultural Context

The `CulturalMapper` handles cultural variations in gesture interpretation:

- **Default (Western)**: Nod = yes, Shake = no
- **Bulgarian**: Nod = no, Shake = yes (inverted)
- **Greek**: Upward nod = no (not yet implemented)
- **South Asian**: Head wobble = yes/maybe (not yet implemented)

The mapper uses **behavioral observation** (which gestures are used) rather than appearance-based assumptions. Users can manually set cultural context if needed.

## Gesture Instance-level Behavior

The system groups individual micro-detections from `GestureDetector` into higher-level gesture **instances** that represent meaningful user actions.

### Micro-detections

`GestureDetector.processFrame(pose)` produces per-frame micro-detections:

```js
{
  type: 'verticalNod' | 'horizontalShake' | 'headTilt' | 'upwardNod' | 'headWobble',
  amplitude: number,       // degrees
  oscillations: number,    // per-window oscillation count
  frequency: number,       // Hz
  confidence: number,      // 0-1
  speed: 'quick' | 'normal' | 'slow',
  timestamp: number        // ms
}
```

### Instance aggregation (HeadGestureAnalyzer)

`HeadGestureAnalyzer` does not emit a `meaning` event for every micro-detection. Instead, it:

1. Maintains per-type instances in memory:
   ```js
   this.gestureInstances[type] = {
     active: true,
     isLong: false,
     emittedBegin: false,
     type,
     startTime,
     lastTime,
     prevTime,
     microCount,
     amplitudeMax,
     oscillationsTotal,
     intervalSum,
     intervalCount,
     confidenceMax,
   };
   ```

2. On each micro-detection:
   - Starts a new instance if none is active.
   - Updates `microCount`, `amplitudeMax`, `oscillationsTotal`, and timing stats.
   - Promotes the instance to **long** when configured `long.minDurationMs` / `long.minMicroCount` are exceeded.
   - May emit a **`phase: 'begin'`** event for long gestures as soon as thresholds are crossed.

3. Closes instances when:
   - No new micro-detections arrive for `inactivityMs` (e.g. 300ms), or
   - `long.maxDurationMs` is exceeded.

### Short vs Long Gestures

Instance behavior is configured per gesture type in `layerBehaviorConfig.layer3Config.gestures.instanceConfig`:

```js
instanceConfig: {
  verticalNod: {
    inactivityMs: 300,
    short: { maxDurationMs: 800, maxMicroCount: 3 },
    long:  { minDurationMs: 800, minMicroCount: 3, maxDurationMs: 4000 },
  },
  horizontalShake: {
    inactivityMs: 300,
    short: { maxDurationMs: 800, maxMicroCount: 3 },
    long:  { minDurationMs: 800, minMicroCount: 3, maxDurationMs: 4000 },
  },
}
```

**Short gestures** (YES / NO):

- Typical single nod / shake.
- Classification:
  - `durationMs <= short.maxDurationMs`
  - `microCount <= short.maxMicroCount`
- Emission:
  - Single `meaning` event with:
    - `category: 'short'`
    - `phase: 'instant'`

**Long gestures** (continuous nodding/shaking – e.g. acknowledgment):

- Many nods / shakes over a longer period.
- Classification:
  - `durationMs >= long.minDurationMs`
  - `microCount >= long.minMicroCount`
- Emission:
  - `phase: 'begin'` (when thresholds crossed) – to start a long-running animation.
  - `phase: 'end'` (on inactivity / max duration) – to end the animation.

### Meaning Events with Instance Metadata

For each completed instance, `HeadGestureAnalyzer` constructs a gesture summary:

```js
{
  type,                 // gesture type
  amplitude,            // max amplitude
  oscillations,         // total oscillations
  frequency,            // last/avg frequency
  confidence,           // max confidence across micros
  microCount,           // number of micro-events
  durationMs,           // from first to last micro
  avgInterEventMs,      // timing between micros
  category: 'short' | 'long',
  phase: 'instant' | 'begin' | 'end',
}
```

This object is passed to `CulturalMapper.interpret()`, which returns an enriched structure including `meaning`, `ambiguous`, `alternativeMeaning`, and cultural context. A `meaning` event is then emitted with:

```js
{
  type: 'meaning',
  timestamp,
  data: {
    meaning,
    gestureType: interpreted.type,
    confidence,
    ambiguous,
    alternativeMeaning,
    speed,
    culturalContext,
    category,       // 'short' | 'long'
    phase,          // 'instant' | 'begin' | 'end'
    microCount,
    durationMs,
    avgInterEventMs,
    gestureData: {
      amplitude,
      oscillations,
      frequency,
    },
  },
}
```

This metadata allows:

- Layer 3 → LayeredEventSynthesizer → AnimationSynthesizer to distinguish:
  - Short YES/NO blinks from long acknowledgments.
  - Begin/end phases for long-running animations.
- The Finetuning Workbench to visualize and tune thresholds using real gesture statistics.

## Engagement-aware Response Policy (Design)

Gesture detection in Layer 3 is designed to be **context-agnostic**:  
`HeadGestureAnalyzer` always reports what it sees (YES, NO, etc.) with rich metadata.  
Whether those gestures should actually **drive animations** depends on the user's **engagement state**.

### Engagement Context

Engagement is derived from other layers/analyzers:

- **Layer 4 – States**:
  - `engaged` / `disengaged` based on face detection and eye state.
- **AttentionAnalyzer**:
  - `attentionScore`, `focusState` (Focused / Distracted).

In the orchestration layer, each synthesized event can be extended with:

```js
engagement: {
  hasFace: boolean,
  engaged: boolean,
  disengaged: boolean,
  attentionScore: number,
  focusState: string,
}
```

### Response Policy (when gestures should trigger animations)

Instead of hardcoding engagement logic in the analyzer, a **response policy** can be applied in or just before `LayeredEventSynthesizer` / `AnimationSynthesizer`:

```js
const meaningPolicies = {
  yes: {
    requiresEngaged: true,
    minAttentionScore: 50,
  },
  no: {
    requiresEngaged: true,
  },
  // future: acknowledgment, strong_no, etc.
};

function shouldAnimateMeaning(meaningEvent, engagement) {
  const policy = meaningPolicies[meaningEvent.data.meaning] || {};
  if (policy.requiresEngaged && !engagement.engaged) return false;
  if (policy.minAttentionScore !== undefined &&
      engagement.attentionScore < policy.minAttentionScore) return false;
  return true;
}
```

This policy:

- Keeps Layer 3 detection pure and reusable.
- Ensures gestures like YES/NO are **ignored when the user is disengaged** (no face, wandering eye).
- Can be extended to other meanings and conditions without changing analyzers.

## Performance

- **Pose tracking**: Every frame (30fps)
- **Gesture detection**: Runs on every frame when pose history is sufficient
- **Cooldown**: 400ms prevents duplicate detections
- **Buffer window**: 2 seconds of pose history for pattern detection
- **Circular buffer**: 90 frames (3 seconds at 30fps)

## Debugging

### Manual Testing

The `LayerDebugMenu` provides buttons to manually trigger meaning events:
- **Yes button**: Triggers `meaning: 'yes'` event
- **No button**: Triggers `meaning: 'no'` event

This allows testing animations without performing actual head gestures.

### Logging

Essential error logging is maintained, but verbose debug logs have been removed for production. Errors are logged when:
- Pose extraction fails consistently
- Gesture detection encounters errors
- Event emission fails

## Future Enhancements

### Planned Gestures

- **Head Tilt**: "I don't know" / uncertainty → Eye roll animation
- **Upward Nod**: Greeting (Western) / No (Greek) → Quick blink
- **Head Wobble**: Yes/Maybe (South Asian) → Pupil wobble animation

### Improvements

- More gesture types
- Gesture intensity detection
- Gesture sequence detection (e.g., double nod = strong yes)
- Audio integration (detect "tsk" sounds with head shake)
- Machine learning for improved accuracy

## Files

### Core Implementation
- `src/analyzers/gesture/HeadGestureAnalyzer.js` - Main analyzer
- `src/services/gestures/headPoseTracker.js` - Pose extraction
- `src/services/gestures/gestureDetector.js` - Pattern detection
- `src/services/gestures/culturalMapper.js` - Meaning interpretation
- `src/services/gestures/CircularBuffer.js` - Pose history storage

### Integration
- `src/orchestration/LayeredEventSynthesizer.js` - Layer 3 processing
- `src/orchestration/layerConfig.js` - Layer configuration
- `src/animations/AnimationSynthesizer.js` - Animation application
- `src/animations/animationConfig.json` - Animation definitions
- `src/components/DynamicEyeLogo.jsx` - Eye rendering with meaning animations

### Documentation
- `HEAD_GESTURES.md` - Research and gesture catalog
- `HEAD_GESTURE_LAYER3_PLAN.md` - Implementation plan
- `LAYER3_MEANING.md` - This document

## References

- See `HEAD_GESTURES.md` for comprehensive gesture catalog and cultural variations
- See `HEAD_GESTURE_LAYER3_PLAN.md` for detailed architecture and implementation plan
- See `UPDATED_LAYER_STRUCTURE.md` for layer hierarchy explanation

---

**Last Updated**: 2025-01-27  
**Status**: ✅ Implemented and Working  
**Version**: 1.0.0

