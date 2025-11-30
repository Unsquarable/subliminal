# Implementation Summary: Feature Classification & Merging Approach

## Feature Classification by Layer

### Layer 0: Mirroring (Base - Always Active)

**Direct mirroring of eye landmarks and physiological signals:**

| Feature | Source | Analyzer | Event Type | Used For |
|---------|--------|----------|------------|----------|
| **Eyelid Openness** | `eyeWideLeft/Right`, `eyeSquintLeft/Right` blendshapes | `BlinkAnalyzer` | `blink_state` | Base eyelid position |
| **Blinking** | `eyeBlinkLeft/Right` blendshapes | `BlinkAnalyzer` | `blink`, `blink_state` | Eye closure (special case) |
| **Gaze Position** | Iris landmarks (468, 473) | `GazeAnalyzer` | `gaze` | Pupil position in eye |
| **Pupil Dilation** | Iris landmarks (geometric) | `PupilAnalyzer` | `pupil_dilation` | Pupil size |
| **Breathing Rate** | Nose tip vertical movement | `BreathingAnalyzer` | `breathing` | Pulsing animation |
| **Breathing Phase** | Nose tip vertical movement | `BreathingAnalyzer` | `breathing` | Pulsing animation (0-1) |

### Layer 1: Emotions (Only When Sustained 1s+)

**Emotional states from blendshapes:**

| Emotion | Detection | Min Duration | Min Confidence | Descriptors |
|---------|-----------|--------------|----------------|-------------|
| **Happy** | Smile + cheek raise | 1000ms | 0.6 | `upperEyelid: 0.6`, `lowerEyelid: 0.85` |
| **Sad** | Brow inner up + mouth frown | 1000ms | 0.6 | `upperEyelid: 0.15`, `lowerEyelid: 0.45` |
| **Angry** | Brow down + eye squint | 1000ms | 0.6 | `upperEyelid: 0.25`, `lowerEyelid: 0.7` |
| **Surprised** | Eye wide + brow outer up | 1000ms | 0.6 | `upperEyelid: 1.0`, `lowerEyelid: 0.15` |
| **Tired/Bored** | Blink patterns + face absence | 1000ms | 1.0 | `upperEyelid: 0.35`, `lowerEyelid: 0.5` |
| **Thinking** | Manual trigger | N/A | N/A | `pupilScale: 1.4` |
| **Focused** | Manual trigger | N/A | N/A | `pupilScale: 0.6` |

### Layer 3: Meaning (Future)

**Semantic understanding:**
- Yes (nodding)
- No (shaking)
- I don't understand (confusion)

### Layer 4: States

**Blinking/Engaged/Disengaged states:**

| State | Trigger | Effect | Priority | Implementation |
|-------|---------|--------|----------|----------------|
| **Blinking** | `eyeBlinkLeft/Right` > 0.5 | Eye closure | Highest (override) | Overrides all layers |
| **Disengaged** | No face detected > 1s | Eyes wander randomly | High (override gaze) | Already implemented as "bored" |
| **Engaged** | Face detected | No modifications | N/A | Default state |

## Automatic Merging Confirmation

### ✅ Confirmed Approach

**Final animation parameters = Automatic merge of all active layer descriptors using hierarchy to resolve collisions**

### ❌ NOT a Predefined Combination List

We do **NOT** maintain combinations like:
```javascript
// ❌ WRONG
combinations: {
  "tired_eyeRoll": { ... },
  "sad_eyeRoll": { ... }
}
```

### ✅ Automatic Merging Process

1. **Collect descriptors** from all active layers
2. **Apply hierarchy** (Layer 0 → 1 → 2 → 3)
3. **Use blend modes** to resolve collisions:
   - **Override**: Blinking (Layer 4) completely replaces eyelid state; Disengaged overrides gaze
   - **Lerp**: Emotions blend with base (70% emotion, 30% base)
   - **Multiplicative**: Pupil scale multiplies

### Example: Tired + Narrow Eyelids

**Automatic computation (no predefined rule):**

```
Input:
- Layer 0: eyelidOpenness=0.3, gazeY=0.6, breathingPhase=0.7
- Layer 1: emotion='tired', upperEyelid=0.35
- Layer 4: state='engaged' (no modifications)

Process:
1. Base: upperEyelid = 0.125 (from 0.3 openness)
2. Emotion: upperEyelid = lerp(0.125, 0.35, 0.7) = 0.2825
3. State: No changes (engaged)

Result:
- upperEyelid: 0.2825 (narrow tired)
- gazeY: 0.6 (natural gaze)
- breathingPhase: 0.7 (pulsing)
✅ Computed automatically!
```

### Example: Disengaged State

**Automatic computation:**

```
Input:
- Layer 0: No face detected (default values)
- Layer 4: state='disengaged', wanderGaze=true

Process:
1. Base: Default gaze values
2. State: Override with wandering

Result:
- wanderGaze: true
- Component handles random gaze targets every 2s
✅ Eyes wander automatically!
```

## RxJS Stream Architecture

```
Analyzer Events (Subjects)
    ↓
merge() → Combined Stream
    ↓
bufferTime(150ms) → Time-Window Buffering
    ↓
map() → Layer 0: Mirroring
    ↓
map() → Layer 1: Emotions (filter by 1s+ duration)
    ↓
map() → Layer 3: Meaning (future)
    ↓
map() → Layer 4: States (engaged/disengaged)
    ↓
map() → Combine Layers (automatic merging)
    ↓
map() → Apply Animation Config
    ↓
distinctUntilChanged() → Final Animation State
```

## Declarative Configuration

All behavior in `animationConfig.json`:
- Layer definitions
- Blend modes (override, lerp, multiplicative)
- Blend factors
- Emotion descriptors
- **NO combination rules** - all automatic!

## Benefits

1. **Infinite Combinations**: Any layer combination works
2. **No Code Changes**: New emotions/movements = config only
3. **Natural Blending**: Hierarchy ensures logical combination
4. **Maintainable**: Clear layer separation
5. **Extensible**: Easy to add new layers/features

