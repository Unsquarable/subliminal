# Feature Classification by Layer

## Layer 0: Mirroring (Base - Always Active)

**Direct mirroring of eye landmarks and physiological signals from face detection:**

### Implemented Features:
1. **Eyelid Openness** (`eyelidOpenness`)
   - Source: `eyeWideLeft/Right`, `eyeSquintLeft/Right` blendshapes
   - Calculation: `0.8 - (avgEyeSquint * 0.6) + (avgEyeWide * 0.3)`
   - Range: 0.2-1.0 (squinted to wide open)
   - Analyzer: `BlinkAnalyzer` (emits in `blink_state` events)
   - Note: Excludes blink state (blinking handled in Layer 4)

3. **Gaze Position** (`gazeX`, `gazeY`, `rawGazeX`, `rawGazeY`)
   - Source: Iris landmarks (468, 473 - left/right iris centers)
   - Mirrors iris position in face
   - Analyzer: `GazeAnalyzer` (emits `gaze` events)

4. **Pupil Dilation** (`pupilDilation`, `pupilScale`)
   - Source: Iris landmarks (geometric) + blendshapes (fallback)
   - Mirrors actual pupil-to-iris ratio
   - Analyzer: `PupilAnalyzer` (emits `pupil_dilation` events)

5. **Breathing Rate & Phase** (`breathingRate`, `breathingPhase`)
   - Source: Nose tip vertical movement (landmark index 1)
   - Mirrors breathing-induced head movement
   - Used for: Pulsing animation (organic margin in eye rendering)
   - Analyzer: `BreathingAnalyzer` (emits `breathing` events)
   - **Note**: This is in Layer 0 for pulsing animation

### Derived Metrics (Not Direct Mirroring):
- **Blink Rate** (`blinkRatePerMin`) - Calculated from blink history
- **Attention Score** - Derived from focus state
- **Tiredness Score** - Derived from blink rate and duration
- **Stress Level** - Derived from heart rate, pupil, attention
- **Heart Rate** - Estimated from blink rate (simplified rPPG)
- **Oxygenation (SpO2)** - Simulated (not real mirroring)

## Layer 1: Emotions (Only When Sustained 1s+)

**Emotional states detected from blendshapes, only active when consistently recorded:**

### Implemented Features:
1. **Happy** - Smile + cheek raise
2. **Sad** - Inner brow raise + mouth frown + drooping eyes
3. **Angry** - Brow down + eye squint + mouth tightening
4. **Surprised** - Eye wide + brow outer up + jaw open
5. **Tired/Bored** - Derived from blink patterns + face detection absence
6. **Thinking** - Manual trigger (pupil dilation)
7. **Focused** - Manual trigger (pupil constriction)

**Activation Criteria:**
- Minimum confidence: 0.6
- Minimum duration: 1000ms (1 second)
- Analyzer: `EmotionAnalyzer` (emits `emotion` events)

## Layer 3: Meaning (Future)

**Semantic understanding - not yet implemented:**
- Yes (nodding)
- No (shaking)
- I don't understand (confusion pattern)

## Layer 4: States

**Blinking/Engaged/Disengaged states:**

### Implemented Features:
1. **Blinking** (Highest priority state)
   - Trigger: `eyeBlinkLeft/Right` blendshapes > 0.5
   - Effect: Eye closure - overrides all other layers
   - Parameters: `eyelidOpenness: 0.0`, `upperEyelid: 0.5`, `lowerEyelid: 0.5`
   - Source: `BlinkAnalyzer` (emits `blink` and `blink_state` events)
   - Blend Mode: Override (highest priority)

2. **Disengaged** (Already implemented as "bored" behavior)
   - Trigger: No face detected for > 1 second
   - Effect: Eyes wander randomly around screen
   - Gaze: Overridden with random targets every 2 seconds
   - Source: Face detection absence + time threshold

3. **Engaged** (Default state)
   - Trigger: Face detected
   - Effect: No modifications (normal operation)
   - All other layers work normally

## Layer Hierarchy & Collision Resolution

### Priority Order (Bottom to Top):
```
Layer 4: States (highest priority - blinking overrides everything)
    ↓ merges with
Layer 3: Meaning (future)
    ↓ merges with
Layer 1: Emotions (1s+ sustained)
    ↓ merges with
Layer 0: Mirroring (base - always active)
```

### Merging Strategy:

**NOT a predefined list of combinations!** Instead:

1. **All active layers contribute descriptors** to final parameters
2. **Hierarchy resolves collisions** using blend modes:
   - **Override**: Higher layer completely replaces lower (blink uses this)
   - **Lerp**: Higher layer blends with lower (emotions use this)
   - **Additive**: Higher layer adds to lower (movements use this)
   - **Multiplicative**: Higher layer multiplies lower (pupil scale uses this)

3. **Example: Tired + Narrow Eyelids**
   - Layer 0 (Mirroring): `eyelidOpenness = 0.3` (narrow from blendshapes)
   - Layer 1 (Emotions): `emotion = 'tired'`, `upperEyelid = 0.35` (from config)
   - Layer 4 (States): `state = 'engaged'` (no modifications)
   
   **Merging Process:**
   1. Start with Layer 0: `upperEyelid = 0.125` (from eyelidOpenness mapping)
   2. Apply Layer 1 (lerp): `upperEyelid = lerp(0.125, 0.35, 0.7)` = 0.2825
   3. Apply Layer 4: No changes (engaged doesn't modify)
   4. Result: Narrow tired eyes (0.2825) with natural gaze and breathing

4. **Example: Disengaged State**
   - Layer 0 (Mirroring): No face detected, default values
   - Layer 4 (States): `state = 'disengaged'`, `wanderGaze = true`
   - Result: Eyes wander randomly (bored behavior)

4. **No predefined "tired_eyeRoll" combination** - it's automatically computed from:
   - Tired emotion descriptor (upperEyelid: 0.35)
   - Eye roll movement descriptor (gazeY modifier)
   - Mirroring base (eyelidOpenness: 0.3)
   - All merged using hierarchy and blend modes

## Declarative Configuration Structure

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
    "movements": {
      "priority": 1,
      "blendMode": "additive",
      "blendFactor": 0.5
    },
    "emotions": {
      "priority": 2,
      "minDuration": 1000,
      "minConfidence": 0.6,
      "blendMode": "lerp",
      "blendFactor": 0.7
    }
  },
  "blending": {
    "strategies": {
      "mirroring_base": { "mode": "override", "description": "Base layer" },
      "movements_enhance": { "mode": "additive", "factor": 0.5 },
      "emotions_modify": { "mode": "lerp", "factor": 0.7 }
    }
  },
  "animations": {
    "blink": {
      "layer": "mirroring",
      "blendMode": "override",
      "parameters": { "eyelidOpenness": 0.0 }
    },
    "emotions": {
      "tired": {
        "layer": "emotions",
        "blendMode": "lerp",
        "parameters": { "upperEyelid": 0.35, "lowerEyelid": 0.5 }
      }
    }
  }
}
```

## Confirmation

**Yes, confirmed:** Final animation parameters are the result of merging all relevant descriptors using hierarchy to resolve collisions. No predefined combination list - all combinations are computed automatically based on:

1. Which layers are active
2. Their descriptors (parameters)
3. Blend modes defined in config
4. Priority order (hierarchy)

This allows infinite combinations without code changes - just merge whatever is active!

