# Layer Merging Approach: Automatic Combination

## Core Principle

**Final animation parameters = Automatic merge of all active layer descriptors using hierarchy to resolve collisions**

## NOT a Predefined Combination List

We do **NOT** maintain a list like:
```javascript
// ❌ WRONG APPROACH
combinations: {
  "tired_eyeRoll": { ... },
  "sad_eyeRoll": { ... },
  "happy_eyeRoll": { ... },
  // ... hundreds of combinations
}
```

## Automatic Merging Process

### Step 1: Collect Active Descriptors

For each active layer, collect its parameter descriptors:

```javascript
// Layer 0 (Mirroring) - Always active
mirroring = {
  eyelidOpenness: 0.3,      // From blendshapes
  gazeX: 0.5,
  gazeY: 0.6,
  pupilDilation: 0.5,
  breathingRate: 15,
  breathingPhase: 0.7,
  isBlinking: false
}

// Layer 1 (Emotions) - Active if sustained 1s+
emotions = {
  emotion: 'tired',
  upperEyelid: 0.35,  // From emotion config
  lowerEyelid: 0.5
}

// Layer 4 (States) - Active if disengaged
states = {
  state: 'engaged',  // or 'disengaged'
  wanderGaze: false  // true if disengaged
}
```

### Step 2: Apply Hierarchy with Blend Modes

Start with Layer 0 (base), then merge higher layers:

```javascript
// Start with mirroring
finalParams = {
  upperEyelid: mapEyelidOpenness(0.3) = 0.125,  // From mirroring
  gazeX: 0.5,
  gazeY: 0.6,
  pupilScale: 1.0,
  breathingRate: 15,
  breathingPhase: 0.7
}

// Merge Layer 1 (emotions) - Lerp
if (emotions.active) {
  // Lerp between mirroring base and emotion target
  finalParams.upperEyelid = lerp(
    finalParams.upperEyelid,  // Current: 0.125 (from mirroring)
    emotions.upperEyelid,     // Target: 0.35 (from emotion)
    0.7                        // 70% toward emotion
  )
  // = 0.125 + (0.35 - 0.125) * 0.7 = 0.2825
}

// Merge Layer 4 (states) - Override for disengaged
if (states.active && states.state === 'disengaged') {
  finalParams.wanderGaze = true;
  finalParams.isDisengaged = true;
  // Gaze will be handled by wandering logic in component
} else {
  finalParams.wanderGaze = false;
  finalParams.isDisengaged = false;
}
```

### Step 3: Result

```javascript
finalParams = {
  upperEyelid: 0.2825,    // Merged: mirroring (0.125) + emotion (0.35) via lerp
  gazeY: 0.45,            // Merged: mirroring (0.6) + movement (-0.3) via additive
  gazeX: 0.5,             // From mirroring (no collision)
  pupilScale: 1.0,        // From mirroring (no collision)
  breathingPhase: 0.7     // From mirroring (no collision)
}
```

## Blend Mode Examples

### Override (Blink)
```javascript
// Blink completely overrides eyelid state
if (mirroring.isBlinking) {
  finalParams.eyelidOpenness = 0.0  // Override
  finalParams.upperEyelid = 0.5     // Override
}
```

### Lerp (Emotions)
```javascript
// Emotion blends with base (70% emotion, 30% base)
finalParams.upperEyelid = baseUpperEyelid + 
  (emotionUpperEyelid - baseUpperEyelid) * 0.7
```

### Multiplicative (Pupil Scale)
```javascript
// Emotion multiplies pupil scale
finalParams.pupilScale = basePupilScale * emotionPupilScale
```

## Benefits

1. **Infinite Combinations**: Any layer combination works automatically
2. **No Code Changes**: New emotions/movements just add descriptors
3. **Natural Blending**: Hierarchy ensures logical combination
4. **Configurable**: Blend modes and factors in JSON config
5. **Maintainable**: Clear separation of concerns

## Example: Tired + Narrow Eyelids

**Automatic combination (no predefined rule needed):**

1. **Layer 0** provides: narrow eyelids (0.3), gaze position, breathing phase
2. **Layer 1** provides: tired emotion (upperEyelid: 0.35)
3. **Layer 4** provides: engaged state (no modifications)

**Merging:**
- Eyelids: `lerp(0.125, 0.35, 0.7) = 0.2825` (narrow tired)
- Gaze: `0.6` (from mirroring, unchanged)
- Breathing: `0.7` (from mirroring, for pulsing)
- Result: **Narrow tired eyes with natural gaze and breathing pulse**

All computed automatically from descriptors + hierarchy + blend modes!

## Example: Disengaged State

**Automatic combination:**

1. **Layer 0** provides: default values (no face detected)
2. **Layer 4** provides: disengaged state (wanderGaze: true)

**Merging:**
- State: `disengaged`
- Gaze: Overridden with wandering (random targets every 2s)
- Result: **Eyes wander around screen** (bored behavior)

All computed automatically!

