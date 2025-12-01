# Animation Synthesizer Flow

## Overview

The animation system processes computer vision events through multiple stages to produce final animation parameters for the dynamic eye.

## Flow Diagram

```
Face Detection (MediaPipe)
    ↓
Analyzers (Emotion, Blink, Gaze, Pupil, Breathing)
    ↓ (emit events via RxJS Subjects)
EventOrchestrator (buffers events in 150ms windows)
    ↓ (emits SynthesizedEvent)
EventSynthesizer (prioritizes & combines events)
    ↓ (emits unified parameters)
AnimationSynthesizer (applies animation config)
    ↓ (emits AnimationState)
DynamicEyeLogo (renders eye)
```

## Stage 1: Analyzers

Each analyzer processes face detection results and emits events:

### BlinkAnalyzer
- **Emits two event types:**
  - `type: 'blink'` - When blink completes (isBlinking becomes false)
  - `type: 'blink_state'` - Continuous state updates with current `isBlinking` status
- **Event data:**
  ```javascript
  {
    isBlinking: boolean,
    blinkScore: number,
    eyelidOpenness: number,
    blinkRatePerMin: number
  }
  ```

### EmotionAnalyzer
- **Emits:** `type: 'emotion'`
- **Event data:**
  ```javascript
  {
    emotion: 'happy' | 'sad' | 'angry' | 'surprised' | 'neutral',
    confidence: number,
    startTime: number,
    duration: number
  }
  ```

### GazeAnalyzer
- **Emits:** `type: 'gaze'`
- **Event data:**
  ```javascript
  {
    gazeX: number,  // 0-1 normalized
    gazeY: number,  // 0-1 normalized
    rawGazeX: number,
    rawGazeY: number
  }
  ```

## Stage 2: EventOrchestrator

- **Buffers events** in 150ms time windows
- **Combines concurrent events** from all analyzers
- **Sorts events by priority** (blink=100, emotion=50, gaze=30, etc.)
- **Emits SynthesizedEvent:**
  ```javascript
  {
    events: AnalyzerEvent[],
    timestamp: number,
    context: { videoElement, canvasCtx }
  }
  ```

## Stage 3: EventSynthesizer

- **Groups events by type** (blink, emotion, gaze, etc.)
- **Processes in priority order** (blink first, then emotion, etc.)
- **Applies event-specific logic:**
  - **Blink:** Sets `isBlinking` and `eyelidOpenness` from `blink_state` events
  - **Emotion:** Sets `emotion`, `emotionConfidence`, `emotionActive`
  - **Gaze:** Sets `gazeX`, `gazeY`, `rawGazeX`, `rawGazeY`
  - **Breathing:** Sets `breathingPhase`
  - **Pupil:** Sets `pupilScale` from dilation ratio

- **Outputs unified parameters:**
  ```javascript
  {
    parameters: {
      isBlinking: boolean,
      eyelidOpenness: number,
      upperEyelid: number,
      lowerEyelid: number,
      gazeX: number,
      gazeY: number,
      emotion: string,
      emotionConfidence: number,
      emotionActive: boolean,
      pupilScale: number,
      breathingPhase: number
    },
    activeAnimations: string[],
    timestamp: number
  }
  ```

## Stage 3.5: Engagement-aware Response Policy (Design)

Before animations are applied, the system can take into account the user's **engagement state** to decide which events should actually drive visual responses.

### Engagement Context

Derived from:

- **Layer 4 – States**: engaged / disengaged, blinking, wandering gaze.
- **AttentionAnalyzer**: attention score, focus state.

The orchestrator can attach an `engagement` snapshot to each synthesized event:

```js
{
  events: [...],
  timestamp,
  context: {
    videoElement,
    canvasCtx,
    engagement: {
      hasFace: boolean,
      engaged: boolean,
      disengaged: boolean,
      attentionScore: number,
      focusState: string,
    },
  },
}
```

### Response Policy for Meanings

Meanings (YES, NO, future acknowledgments) from Layer 3 are filtered through a **response policy**:

```js
const meaningPolicies = {
  yes: { requiresEngaged: true, minAttentionScore: 50 },
  no:  { requiresEngaged: true },
  // acknowledgment, strong_no, etc. can add their own rules
};

function shouldAnimateMeaning(meaningEvent, engagement) {
  const policy = meaningPolicies[meaningEvent.data.meaning] || {};
  if (policy.requiresEngaged && !engagement.engaged) return false;
  if (policy.minAttentionScore !== undefined &&
      engagement.attentionScore < policy.minAttentionScore) return false;
  return true;
}
```

Only meanings that pass this policy are forwarded to `LayeredEventSynthesizer` / `AnimationSynthesizer` to influence the final eye animation. This ensures, for example, that head gestures made while **disengaged** do not trigger YES/NO animations.

## Stage 4: AnimationSynthesizer

- **Interprets animation configuration** from `animationConfig.json`
- **Applies animations in priority order:**
  1. **Blink** (priority 100) - if `isBlinking === true`
  2. **Emotion** (priority 50) - if `emotionActive === true`
  3. **Pupil** (priority 40)
  4. **Gaze** (priority 30)
  5. **Breathing** (priority 20)

- **Blending modes:**
  - `override` - Direct replacement (blink uses this)
  - `lerp` - Linear interpolation (emotions use this)
  - `multiply` - Multiplicative (pupil scale uses this)
  - `add` - Additive (breathing uses this)

- **Blink animation application:**
  ```javascript
  // From animationConfig.json
  blink: {
    priority: 100,
    parameters: {
      eyelidOpenness: 0.0,  // Closed
      upperEyelid: 0.5,
      lowerEyelid: 0.5,
      blendMode: "override"  // Overrides all other animations
    }
  }
  ```

- **Final output:**
  ```javascript
  {
    parameters: {
      // Final blended values
      upperEyelid: number,
      lowerEyelid: number,
      eyelidOpenness: number,
      pupilScale: number,
      gazeX: number,
      gazeY: number,
      // ... etc
    },
    activeAnimations: ['blink', 'emotion:happy'],
    timestamp: number
  }
  ```

## Stage 5: DynamicEyeLogo

- **Receives `animationState` prop** (optional)
- **If provided, overrides individual props:**
  ```javascript
  if (animationState && animationState.parameters) {
    isBlinking = params.isBlinking ?? isBlinking;
    eyelidOpenness = params.eyelidOpenness ?? eyelidOpenness;
    // ... etc
  }
  ```

- **Renders eye** using final parameters

## Key Fixes for Blink Issue

1. **EventSynthesizer now handles both `'blink'` and `'blink_state'` event types:**
   - Checks for `'blink_state'` events when processing 'blink' type
   - Uses `blink_state` events for current `isBlinking` status (more frequent)

2. **AnimationSynthesizer checks `isBlinking` directly:**
   - Changed from `if (parameters.isBlinking || activeAnimations.includes('blink'))`
   - To: `if (parameters.isBlinking)`
   - This ensures blink animation is applied whenever `isBlinking === true`

3. **Blink animation uses `override` blend mode:**
   - Ensures blink completely overrides other animations (emotions, etc.)
   - Sets `eyelidOpenness: 0.0` to close the eye

## Debugging Tips

To debug animation issues:

1. **Check analyzer events:**
   ```javascript
   // In BlinkAnalyzer, add console.log:
   console.log('Blink event:', { type, isBlinking, eyelidOpenness });
   ```

2. **Check EventSynthesizer output:**
   ```javascript
   // In EventSynthesizer.synthesize(), add:
   console.log('Synthesized:', { isBlinking, activeAnimations });
   ```

3. **Check AnimationSynthesizer output:**
   ```javascript
   // In AnimationSynthesizer.synthesize(), add:
   console.log('Final animation state:', finalParams);
   ```

4. **Check DynamicEyeLogo props:**
   ```javascript
   // In DynamicEyeLogo, add:
   console.log('Eye props:', { isBlinking, eyelidOpenness, animationState });
   ```

