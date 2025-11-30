# Layer System Clarification

## Confirmation: Automatic Merging Approach

**YES, CONFIRMED:** Final animation parameters are the result of merging all relevant descriptors using hierarchy to resolve collisions. There is NO predefined list of combinations.

## How It Works

### 1. Each Layer Provides Descriptors

**Layer 0 (Mirroring)** - Always active, base layer:
- `eyelidOpenness` - From blendshapes (eyeWide, eyeSquint)
- `isBlinking` - From blendshapes (eyeBlink)
- `gazeX`, `gazeY` - From iris landmarks
- `pupilDilation` - From iris landmarks
- `breathingRate`, `breathingPhase` - From nose tip movement (for pulsing)

**Layer 1 (Movements)** - Active when detected:
- `eyeRoll` - From gaze velocity patterns
- `headMovement` - Future

**Layer 2 (Emotions)** - Active when sustained 1s+:
- `emotion` - Emotion name
- `upperEyelid`, `lowerEyelid` - From emotion config
- `pupilScale` - From emotion config (for thinking/focused)

**Layer 3 (Meaning)** - Future:
- `meaning` - Semantic understanding

### 2. Automatic Merging Process

```javascript
// Step 1: Start with Layer 0 (mirroring) as base
finalParams = {
  upperEyelid: mapEyelidOpenness(mirroring.eyelidOpenness),
  gazeY: mirroring.gazeY,
  pupilScale: mapPupilDilation(mirroring.pupilDilation),
  breathingPhase: mirroring.breathingPhase
}

// Step 2: Merge Layer 1 (movements) - Additive
if (movements.active) {
  finalParams.gazeY += movements.eyeRoll.y * 0.5  // 50% influence
}

// Step 3: Merge Layer 2 (emotions) - Lerp
if (emotions.active) {
  finalParams.upperEyelid = lerp(
    finalParams.upperEyelid,      // Current (mirroring + movements)
    emotions.upperEyelid,          // Target (from emotion config)
    0.7                            // 70% toward emotion
  )
}
```

### 3. Example: Tired + Narrow Eyelids + Eye Roll

**Input:**
- Layer 0: `eyelidOpenness = 0.3` (narrow), `gazeY = 0.6`
- Layer 1: `eyeRoll = {y: -0.3, intensity: 0.8}`
- Layer 2: `emotion = 'tired'`, `upperEyelid = 0.35` (from config)

**Merging:**
1. Base from mirroring: `upperEyelid = 0.125` (from 0.3 openness)
2. Add movement: `gazeY = 0.6 + (-0.3 * 0.5) = 0.45`
3. Lerp emotion: `upperEyelid = lerp(0.125, 0.35, 0.7) = 0.2825`

**Result:**
- `upperEyelid: 0.2825` (narrow tired eyes)
- `gazeY: 0.45` (upward roll)
- **No predefined rule needed - computed automatically!**

## Key Points

1. **No Combination List**: We don't maintain `tired_eyeRoll`, `sad_eyeRoll`, etc.
2. **Automatic Computation**: Any layer combination works automatically
3. **Hierarchy Resolves Collisions**: Higher layers use blend modes to merge
4. **Declarative**: Blend modes and factors in JSON config
5. **Infinite Combinations**: Works for any emotion + movement + mirroring state

## Breathing in Layer 0

**Confirmed:** Breathing rate and phase are in Layer 0 (mirroring) because:
- They mirror actual breathing-induced head movement
- Used for pulsing animation (organic margin in eye rendering)
- Always active (like other mirroring features)

