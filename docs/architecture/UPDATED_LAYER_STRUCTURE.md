# Updated Layer Structure

## New Hierarchy

```
Layer 4: States (engaged/disengaged)
    ↓ combines with
Layer 3: Meaning (future)
    ↓ combines with
Layer 1: Emotions (1s+ sustained)
    ↓ combines with
Layer 0: Mirroring (base - always active)
```

## Changes from Original Plan

### Removed
- **Layer 1: Movements** - Removed (eye rolling can be detected from gaze patterns if needed in future)

### Renamed
- **Layer 2 → Layer 1: Emotions** - Now Layer 1 (directly above mirroring)

### Added
- **Layer 4: States** - New layer for engaged/disengaged states

## Layer 4: States

### Blinking (Highest Priority)
- **Trigger**: `eyeBlinkLeft/Right` blendshapes > 0.5
- **Effect**: Eye closure - overrides all other layers
- **Parameters**: `eyelidOpenness: 0.0`, `upperEyelid: 0.5`, `lowerEyelid: 0.5`
- **Blend Mode**: Override (highest priority)
- **Active**: `true` when blinking

### Engaged
- **Trigger**: Face detected (and not blinking)
- **Effect**: No modifications (normal operation)
- **Active**: `false` (doesn't modify anything)

### Disengaged
- **Trigger**: No face detected for > 1 second (and not blinking)
- **Effect**: Eyes wander randomly (already implemented as "bored" behavior)
- **Implementation**: 
  - Sets `wanderGaze = true`
  - Component handles random gaze targets every 2 seconds
  - Overrides normal gaze tracking
- **Active**: `true` when disengaged

## Implementation Notes

The disengaged state is already implemented in the legacy system as the "bored" emotion. In the new system, it will be:
- Detected in Layer 4 (States) based on face detection absence
- Applied as a state rather than an emotion
- Can still combine with emotions (e.g., disengaged + tired = wandering tired eyes)

## Automatic Merging Still Applies

All layers still merge automatically:
- Layer 0 provides base (mirroring)
- Layer 1 modifies base (emotions via lerp)
- Layer 4 can override gaze (disengaged via override)
- No predefined combinations needed!

