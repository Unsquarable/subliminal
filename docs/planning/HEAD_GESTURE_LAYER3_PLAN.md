# Head Gesture Integration Plan - Layer 3 (Meaning)

## Overview

This plan outlines the approach to integrate head gesture recognition into the modular analyzer architecture as **Layer 3: Meaning**. The system will detect head gestures (nod, shake, tilt, etc.) and interpret them as semantic meanings (yes, no, uncertain) that the dynamic eye can respond to.

## Architecture Principles

### Modular Design
- **HeadGestureAnalyzer**: Extends base `Analyzer` class, follows same pattern as other analyzers
- **Reuses existing gesture detection**: Integrates `HeadPoseTracker`, `GestureDetector`, and `CulturalMapper` from `src/services/gestures/`
- **Event-driven**: Emits RxJS events that flow through `EventOrchestrator` → `LayeredEventSynthesizer` → `AnimationSynthesizer`

### Resilience
- **Error isolation**: Gesture detection failures don't crash the system
- **Graceful degradation**: If gesture detection fails, Layer 3 simply remains inactive
- **Cooldown mechanism**: Prevents duplicate gesture detections
- **Confidence thresholds**: Only emits events when confidence is high enough

### Expandability
- **Easy to add new gestures**: Add detection method to `GestureDetector`, add meaning mapping to `CulturalMapper`
- **Configurable thresholds**: All detection parameters are configurable
- **Cultural context support**: Already built into `CulturalMapper` for future expansion
- **Animation config**: New gesture meanings can be added to `animationConfig.json` without code changes

## Implementation Structure

### 1. HeadGestureAnalyzer (`src/analyzers/gesture/HeadGestureAnalyzer.js`)

**Purpose**: Analyzes head pose from face landmarks and detects gestures, emitting meaning events.

**Responsibilities**:
- Extract head pose using `HeadPoseTracker`
- Detect gestures using `GestureDetector`
- Interpret meanings using `CulturalMapper`
- Emit `meaning` events to the orchestrator

**Event Types**:
- `type: 'meaning'` - Emitted when a gesture is detected and interpreted
- Event data structure:
  ```javascript
  {
    meaning: 'yes' | 'no' | 'uncertain' | 'greeting' | 'respect' | null,
    gestureType: 'verticalNod' | 'horizontalShake' | 'headTilt' | 'upwardNod' | 'headWobble',
    confidence: number, // 0-1
    ambiguous: boolean, // Whether meaning is culturally ambiguous
    alternativeMeaning: string | null, // Alternative interpretation if ambiguous
    speed: 'quick' | 'normal' | 'slow',
    culturalContext: 'neutral' | 'western' | 'bulgarian' | 'greek' | 'southAsian'
  }
  ```

**Integration Points**:
- Uses `HeadPoseTracker` from `src/services/gestures/headPoseTracker.js`
- Uses `GestureDetector` from `src/services/gestures/gestureDetector.js`
- Uses `CulturalMapper` from `src/services/gestures/culturalMapper.js`
- Registers with `AnalyzerManager` as `'gesture'` analyzer

**Configuration**:
```javascript
{
  enabled: true,
  priority: 60, // Higher than emotions (50) but lower than states (100)
  minConfidence: 0.7, // Only emit if confidence >= 0.7
  cooldown: 500, // ms between gesture detections
  sensitivity: 0.7 // Gesture detection sensitivity
}
```

### 2. Layer Configuration Update (`src/orchestration/layerConfig.js`)

**Changes**:
```javascript
layer3: {
    name: 'Meaning',
    description: 'Head gesture meanings (yes, no, uncertain)',
    eventTypes: ['meaning'] // Add meaning events
}
```

### 3. LayeredEventSynthesizer Update (`src/orchestration/LayeredEventSynthesizer.js`)

**Changes to `getMeaningLayer()` method**:
```javascript
getMeaningLayer(eventsByType, timestamp) {
    const layer = {
        meaning: null, // 'yes', 'no', 'uncertain', 'greeting', 'respect'
        gestureType: null, // Original gesture type
        confidence: 0,
        active: false,
        ambiguous: false,
        alternativeMeaning: null,
        culturalContext: 'neutral'
    };

    const meaningEvents = eventsByType.get('meaning') || [];
    if (meaningEvents.length === 0) {
        return layer;
    }

    // Get most recent meaning event
    const latestMeaning = meaningEvents[meaningEvents.length - 1];
    const meaningData = latestMeaning.data;
    
    if (!meaningData) {
        return layer;
    }

    layer.meaning = meaningData.meaning;
    layer.gestureType = meaningData.gestureType;
    layer.confidence = meaningData.confidence || 0;
    layer.ambiguous = meaningData.ambiguous || false;
    layer.alternativeMeaning = meaningData.alternativeMeaning;
    layer.culturalContext = meaningData.culturalContext || 'neutral';

    // Only activate if confidence is high enough and meaning is not null
    layer.active = layer.confidence >= 0.7 && layer.meaning !== null;

    return layer;
}
```

**Changes to `combineLayers()` method**:
```javascript
// Apply meaning (Layer 3) - semantic understanding
if (meaning.active) {
    // Meaning layer provides semantic context
    // Animation will be applied by AnimationSynthesizer based on meaning
    params.meaning = meaning.meaning;
    params.meaningActive = true;
    params.meaningGestureType = meaning.gestureType;
    params.meaningConfidence = meaning.confidence;
    params.meaningAmbiguous = meaning.ambiguous;
}
```

### 4. Animation Configuration (`src/animations/animationConfig.json`)

**Add meaning-based animations**:
```json
{
  "animations": {
    "meaning": {
      "yes": {
        "priority": 60,
        "minConfidence": 0.7,
        "parameters": {
          "action": "blink",
          "blinkCount": 1,
          "blinkDuration": 400,
          "blinkIntensity": 0.8,
          "blendMode": "override"
        }
      },
      "no": {
        "priority": 60,
        "minConfidence": 0.7,
        "parameters": {
          "action": "doubleBlink",
          "blinkCount": 2,
          "blinkInterval": 200,
          "blinkDuration": 200,
          "blinkIntensity": 0.7,
          "blendMode": "override"
        }
      },
      "uncertain": {
        "priority": 60,
        "minConfidence": 0.7,
        "parameters": {
          "action": "eyeRoll",
          "direction": "auto", // Match head tilt direction
          "duration": 500,
          "pupilOffsetX": 0.2,
          "pupilOffsetY": 0.1,
          "blendMode": "lerp"
        }
      },
      "greeting": {
        "priority": 60,
        "minConfidence": 0.7,
        "parameters": {
          "action": "quickBlink",
          "blinkCount": 1,
          "blinkDuration": 200,
          "blinkIntensity": 0.5,
          "blendMode": "override"
        }
      },
      "respect": {
        "priority": 60,
        "minConfidence": 0.7,
        "parameters": {
          "action": "slowBlink",
          "blinkCount": 1,
          "blinkDuration": 1200,
          "blinkIntensity": 0.9,
          "pupilOffsetY": 0.2, // Look down
          "blendMode": "override"
        }
      }
    }
  }
}
```

### 5. AnimationSynthesizer Update (`src/animations/AnimationSynthesizer.js`)

**Add meaning animation handling**:
- Check for `meaning` in animation state
- Look up meaning animation config (yes, no, uncertain, etc.)
- Apply animation parameters based on meaning type
- Handle gesture-specific animations (e.g., eye roll direction for head tilt)

### 6. AnalyzerManager Registration (`src/analyzers/AnalyzerManager.js`)

**Add HeadGestureAnalyzer**:
```javascript
import { HeadGestureAnalyzer } from './gesture/HeadGestureAnalyzer.js';

// In initialize() method:
const gestureAnalyzer = new HeadGestureAnalyzer({
    enabled: true,
    priority: 60,
    minConfidence: 0.7,
    cooldown: 500,
    sensitivity: 0.7
});
this.registerAnalyzer(gestureAnalyzer);
```

## Data Flow

```
Face Detection (MediaPipe)
    ↓
HeadGestureAnalyzer.process()
    ↓
HeadPoseTracker.extractPose() → { pitch, yaw, roll, velocity }
    ↓
GestureDetector.processFrame() → { type, confidence, speed, ... }
    ↓
CulturalMapper.interpret() → { meaning, ambiguous, alternativeMeaning, ... }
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

## Layer Priority & Blending

**Layer Hierarchy** (from highest to lowest priority):
1. **Layer 4 (States)**: Blinking, engaged/disengaged - **Override** blend mode
2. **Layer 3 (Meaning)**: Head gesture meanings - **Override** blend mode (temporary, short duration)
3. **Layer 1 (Emotions)**: Sustained emotions - **Lerp** blend mode
4. **Layer 0 (Mirroring)**: Base mirroring - Always active

**Blending Rules**:
- **Meaning animations are temporary**: They play once when detected, then return to base state
- **Meaning overrides emotions**: If user nods "yes" while showing "sad", the nod animation plays, then returns to sad
- **Meaning doesn't override blinking**: If user blinks while gesturing, blink takes priority
- **Meaning animations are short**: 200-1200ms duration, then fade back to base

## Implementation Phases

### Phase 1: Core Analyzer (Priority: HIGH)
1. Create `HeadGestureAnalyzer` class extending `Analyzer`
2. Integrate `HeadPoseTracker`, `GestureDetector`, `CulturalMapper`
3. Implement `process()` method that:
   - Extracts head pose from face landmarks
   - Detects gestures
   - Interprets meanings
   - Emits meaning events
4. Register with `AnalyzerManager`
5. Test basic gesture detection → event emission

### Phase 2: Layer Integration (Priority: HIGH)
1. Update `layerConfig.js` to include `'meaning'` events in Layer 3
2. Update `LayeredEventSynthesizer.getMeaningLayer()` to process meaning events
3. Update `LayeredEventSynthesizer.combineLayers()` to include meaning in animation params
4. Test meaning events flow through to animation state

### Phase 3: Animation Configuration (Priority: MEDIUM)
1. Add meaning animations to `animationConfig.json`
2. Update `AnimationSynthesizer` to handle meaning animations
3. Implement animation actions:
   - `blink`: Single blink
   - `doubleBlink`: Two rapid blinks
   - `eyeRoll`: Pupil movement matching head tilt
   - `quickBlink`: Fast acknowledgment
   - `slowBlink`: Deliberate acknowledgment
4. Test eye responses to gestures

### Phase 4: Advanced Features (Priority: LOW)
1. Add gesture speed variations (quick nod = eager yes, slow nod = thoughtful yes)
2. Add gesture intensity variations (strong shake = emphatic no)
3. Add cultural context UI controls (manual override)
4. Add gesture history/debugging UI
5. Optimize performance (reduce pose tracking frequency if needed)

## Error Handling

### HeadGestureAnalyzer Errors
- **Missing face landmarks**: Return null, don't emit event
- **HeadPoseTracker failure**: Log warning, skip frame
- **GestureDetector failure**: Log warning, continue processing
- **CulturalMapper failure**: Use default interpretation, log warning

### Graceful Degradation
- If gesture detection is disabled, Layer 3 simply remains inactive
- If confidence is too low, don't emit event (silent failure)
- If cooldown is active, skip detection (prevent spam)

## Testing Strategy

### Unit Tests
- `HeadGestureAnalyzer.process()` with mock face landmarks
- Event emission with correct structure
- Cooldown mechanism
- Confidence threshold filtering

### Integration Tests
- Gesture detection → event emission → Layer 3 → animation state
- Multiple gestures in sequence (cooldown)
- Gesture + emotion combination (priority)
- Gesture + blink combination (priority)

### Manual Testing
- Test each gesture type (nod, shake, tilt, etc.)
- Test cultural variations (if implemented)
- Test animation responses
- Test layer toggling (disable Layer 3)
- Test performance (30fps target)

## Configuration Options

### User Settings (Future)
```javascript
{
  gestureSettings: {
    enabled: true,
    sensitivity: 0.7, // 0-1
    minConfidence: 0.7, // 0-1
    cooldown: 500, // ms
    culturalContext: 'auto' | 'western' | 'bulgarian' | 'greek' | 'southAsian',
    enabledGestures: ['verticalNod', 'horizontalShake', 'headTilt', ...]
  }
}
```

## Performance Considerations

### Optimization Strategies
- **Pose tracking frequency**: Only track pose every N frames (e.g., every 2 frames = 15fps)
- **Gesture detection frequency**: Only run detection every N frames
- **Circular buffer size**: Limit pose history buffer (currently 90 frames = 3s at 30fps)
- **Event emission throttling**: Cooldown prevents excessive events

### Target Performance
- **Pose extraction**: < 5ms per frame
- **Gesture detection**: < 10ms per frame
- **Total overhead**: < 15ms per frame (should maintain 30fps)

## Future Enhancements

### Short-term
- Add more gesture types (head bow, chin thrust, etc.)
- Add gesture intensity detection
- Add gesture sequence detection (e.g., double nod = strong yes)

### Long-term
- Machine learning for gesture recognition
- Audio integration (detect "tsk" sounds with head shake)
- Multi-person gesture detection
- Gesture-based UI controls

## Files to Create/Modify

### New Files
- `src/analyzers/gesture/HeadGestureAnalyzer.js` - Main analyzer class

### Modified Files
- `src/analyzers/AnalyzerManager.js` - Register HeadGestureAnalyzer
- `src/orchestration/layerConfig.js` - Add 'meaning' to Layer 3
- `src/orchestration/LayeredEventSynthesizer.js` - Implement getMeaningLayer()
- `src/animations/animationConfig.json` - Add meaning animations
- `src/animations/AnimationSynthesizer.js` - Handle meaning animations
- `src/components/LayerDebugMenu.jsx` - Add Layer 3 controls (optional)

### Existing Files (Reuse)
- `src/services/gestures/headPoseTracker.js` - Already implemented
- `src/services/gestures/gestureDetector.js` - Already implemented
- `src/services/gestures/culturalMapper.js` - Already implemented
- `src/services/gestures/CircularBuffer.js` - Already implemented

## Success Criteria

1. ✅ HeadGestureAnalyzer detects gestures and emits meaning events
2. ✅ Meaning events flow through orchestrator to Layer 3
3. ✅ Eye responds to gestures with appropriate animations
4. ✅ Layer 3 can be toggled on/off via debug menu
5. ✅ Gesture detection doesn't impact performance (< 15ms overhead)
6. ✅ System gracefully handles detection failures
7. ✅ Cooldown prevents duplicate detections
8. ✅ Confidence thresholds filter low-quality detections

## Notes

- **Cultural sensitivity**: The system uses behavioral observation, not appearance-based assumptions
- **Privacy**: All processing happens locally, no data sent to servers
- **Accessibility**: Gesture-based communication can help users with motor impairments
- **Extensibility**: Easy to add new gestures by extending GestureDetector and CulturalMapper


