# Head Gesture Recognition - Research & Implementation

## Overview

This document serves as the central reference for head gesture recognition features in `subliminal-eye`. It catalogs common head gestures across cultures, tracks implementation status, and documents technical challenges.

**Goal**: Enable the eye to identify and interpret common head gestures for non-verbal communication, accounting for cultural variations.

---

## Head Gesture Catalogue

### Gesture Classification

| Gesture Name | Movement Description | Primary Meaning(s) | Cultural Variations | Ambiguity Level | Technical Difficulty |
|-------------|---------------------|-------------------|---------------------|----------------|---------------------|
| **Vertical Nod** | Head moves up and down | **Yes** (Most cultures)<br>Agreement, acknowledgment | **No** in Bulgaria, Albania<br>**Uncertain/Maybe** in some contexts | ⚠️ HIGH | 🟢 LOW |
| **Upward Nod** | Single upward head tilt | **No** in Greece, Cyprus, Turkey, Iran<br>Casual greeting (Western) | Varies significantly by region | ⚠️ HIGH | 🟡 MEDIUM |
| **Horizontal Shake** | Head moves side to side | **No** (Most cultures)<br>Disagreement, negation | **Yes** in Bulgaria, Saudi Arabia<br>**Confusion** in Turkey | ⚠️ HIGH | 🟢 LOW |
| **Head Wobble/Bobble** | Side-to-side tilting in arcs | **Yes/Maybe/I understand** (India, South Asia)<br>Acknowledgment, politeness | Unique to South Asian cultures<br>Meaning depends on speed, intensity | ⚠️ VERY HIGH | 🔴 HIGH |
| **Multiple Quick Nods** | Rapid up-down motion | Eager agreement<br>Strong affirmation | Universal understanding | ✅ LOW | 🟡 MEDIUM |
| **Slow Deliberate Nod** | Slow up-down motion | Contemplation<br>Thoughtful agreement | Universal understanding | ✅ LOW | 🟡 MEDIUM |
| **Single Nod Down** | One downward motion | Acknowledgment<br>Greeting (casual) | Universal understanding | ✅ LOW | 🟢 LOW |
| **Head Tilt (Side)** | Head tilts to shoulder | **"I don't know"**<br>Confusion, uncertainty<br>Curiosity | Universal, but intensity varies | ⚠️ MEDIUM | 🟡 MEDIUM |
| **Head Tilt Back** | Head tilts backward | Arrogance, dismissal<br>Surprise (if quick) | Cultural interpretation varies | ⚠️ MEDIUM | 🟡 MEDIUM |
| **Chin Thrust Up** | Chin pushed upward/forward | **No** (Mediterranean, Latin America)<br>Acknowledgment | Can be confused with upward nod | ⚠️ HIGH | 🔴 HIGH |
| **Head Bow** | Head bows forward | Respect, greeting, apology<br>Submission | Depth varies by culture (deep in Japan) | ✅ LOW | 🟡 MEDIUM |
| **Head Turn Away** | Head rotates to side | Disagreement<br>Disinterest, avoidance | Universal understanding | ✅ LOW | 🟢 LOW |
| **Head Shake with Tsk** | Horizontal shake + tongue click | **No** (Stronger negation)<br>Disapproval | Greece, Middle East, some African cultures | ⚠️ MEDIUM | 🔴 HIGH |
| **Figure-8 Wobble** | Head moves in figure-8 pattern | Strong agreement (India)<br>Enthusiastic yes | Primarily South Asian | ⚠️ HIGH | 🔴 VERY HIGH |
| **Circular Head Roll** | Head rotates in circle | Relaxation (physical)<br>Can indicate sarcasm | Not communicative in most contexts | ⚠️ LOW | 🟡 MEDIUM |

---

## Cultural Ambiguity Map

### Critical Ambiguities

These gestures have **opposite meanings** in different cultures:

| Gesture | Meaning in Most Cultures | Opposite Meaning | Regions with Opposite Meaning |
|---------|-------------------------|------------------|------------------------------|
| Vertical Nod | **YES** | **NO** | Bulgaria, Albania |
| Horizontal Shake | **NO** | **YES** | Bulgaria, Saudi Arabia |
| Upward Nod | Greeting | **NO** | Greece, Cyprus, Turkey, Iran |
| Head Wobble | (Not used) | **YES/MAYBE** | India, Pakistan, Bangladesh, Nepal, Sri Lanka |

### Context-Dependent Gestures

These gestures require **additional context** (speed, intensity, facial expression):

| Gesture | Variable Factors | Range of Meanings |
|---------|-----------------|-------------------|
| Head Wobble | Speed, tilt angle, facial expression | Yes, Maybe, I understand, Polite refusal, Acknowledgment |
| Vertical Nod | Speed, repetition | Eager yes, Casual acknowledgment, Contemplative agreement, Just listening |
| Head Tilt | Direction, angle | I don't know, Curiosity, Playfulness, Confusion |
| Chin Thrust | Intensity, context | No, Acknowledgment, "Over there", Dismissal |

---

## Technical Considerations

### MediaPipe Landmarks for Gesture Detection

| Gesture Type | Required Landmarks | Key Metrics |
|-------------|-------------------|-------------|
| Vertical Motion | Nose (1), Forehead, Chin | Y-axis displacement over time, velocity |
| Horizontal Motion | Nose (1), Left/Right Face | X-axis displacement, rotation angle |
| Tilt Motion | Left/Right Ears, Nose | Angle between ear-nose line and vertical |
| Wobble Pattern | Nose (1), Ears, Rotation | Oscillation pattern, frequency, amplitude |
| Bow/Forward Motion | Nose (1), Forehead | Z-axis displacement (depth), angle change |

### Detection Challenges

1. **Temporal Analysis**: Gestures are time-based patterns, not single frames
2. **Micro-movements**: Need to distinguish intentional gestures from natural head movement
3. **Speed Variations**: Same gesture at different speeds = different meanings
4. **Compound Gestures**: Some gestures combine with facial expressions or sounds
5. **Cultural Context**: Need user preference settings for interpretation

### Proposed Signal Processing

```
Raw Landmarks → Smoothing → Feature Extraction → Pattern Recognition → Cultural Mapping → Interpretation
```

**Smoothing**: Kalman filter or moving average to reduce jitter
**Features**: Displacement, velocity, acceleration, frequency, amplitude
**Pattern Recognition**: Template matching or ML classifier
**Cultural Mapping**: User-configurable cultural context setting

---

## Implementation Status

### ✅ Implemented & Stable

*No gestures implemented yet. This section will be updated as features are developed.*

---

### ⚠️ Implemented & Unstable

*No gestures implemented yet. This section will be updated as features are developed.*

---

### ❌ Dropped Features

*No features dropped yet. This section will document gestures that were attempted but not feasible.*

---

## Prioritization for Implementation

### Phase 1: Universal Gestures (Low Ambiguity)

Priority: **HIGH** | Difficulty: **LOW-MEDIUM**

These gestures have consistent meanings across cultures:

1. **Vertical Nod (Western "Yes")** - Most common affirmative gesture
2. **Horizontal Shake (Western "No")** - Most common negative gesture
3. **Head Tilt (Side)** - "I don't know" / confusion
4. **Head Turn Away** - Disagreement / disinterest

**Rationale**: Start with universally understood gestures to build core detection capabilities.

---

### Phase 2: Intensity Variations

Priority: **MEDIUM** | Difficulty: **MEDIUM**

Detect variations in gesture intensity to refine meaning:

1. **Multiple Quick Nods** - Eager agreement
2. **Slow Deliberate Nod** - Thoughtful agreement
3. **Single Nod Down** - Acknowledgment

**Rationale**: Enhance expressiveness for users who want nuanced communication.

---

### Phase 3: Cultural Adaptation

Priority: **MEDIUM** | Difficulty: **HIGH**

Implement cultural context switching:

1. **Bulgarian Mode**: Invert nod/shake meanings
2. **Greek Mode**: Upward nod = No
3. **South Asian Mode**: Enable head wobble detection

**Rationale**: Make the system truly multicultural and inclusive.

---

### Phase 4: Advanced Gestures

Priority: **LOW** | Difficulty: **VERY HIGH**

Complex gestures requiring advanced pattern recognition:

1. **Head Wobble (South Asian)** - Multiple meaning states
2. **Chin Thrust** - Requires face mesh precision
3. **Figure-8 Wobble** - Complex 3D pattern
4. **Head Shake with Tsk** - Requires audio integration

**Rationale**: These provide high value but require significant R&D investment.

---

## Configuration Design

### User Settings (Proposed)

```javascript
{
  gestureSettings: {
    culturalContext: 'western' | 'bulgarian' | 'greek' | 'southAsian' | 'custom',
    sensitivity: 0.0 - 1.0, // How subtle gestures trigger detection
    minDuration: 300, // Minimum gesture duration in ms
    enabledGestures: ['nod', 'shake', 'tilt', 'wobble', ...],
    customMappings: {
      verticalNod: 'yes' | 'no' | 'maybe',
      horizontalShake: 'no' | 'yes' | 'confused',
      // ... other mappings
    }
  }
}
```

---

## Future Work

### Research Needed

1. **Audio Integration**: Detect gestures combined with sounds (tsk, tongue click)
2. **Facial Expression Correlation**: Combine head gestures with emotion detection
3. **Context Awareness**: Use conversation history to disambiguate gestures
4. **Machine Learning**: Train models on culturally diverse datasets
5. **Real-time Feedback**: Visual indicators showing detected gesture

### Technical Improvements

1. **3D Head Pose Estimation**: More accurate depth and rotation tracking
2. **Gesture Timeline**: Show history of gestures over time
3. **Confidence Scoring**: Indicate certainty of gesture interpretation
4. **Multi-Person Support**: Detect gestures from multiple faces
5. **Accessibility**: Gesture-based controls for users with motor impairments

### Partnerships

1. **Cultural Consultants**: Validate gesture meanings with native speakers
2. **Accessibility Experts**: Ensure inclusive design
3. **Dataset Providers**: Access to diverse head gesture recordings

---

## References & Resources

### Academic Research

- Cross-cultural non-verbal communication studies
- MediaPipe head pose estimation documentation
- Gesture recognition signal processing techniques

### Datasets (Potential)

- Need culturally diverse head gesture video datasets
- Consider creating our own labeled dataset

### Related Libraries

- MediaPipe Pose/Face Mesh
- TensorFlow.js for ML models
- Signal processing libraries for temporal analysis

---

## Notes

- This document is living and will be updated as implementation progresses
- All cultural information should be validated with native speakers before release
- Gesture meanings can be highly contextual; system should allow user override
- Privacy: All gesture detection happens locally, no data transmitted

---

**Last Updated**: 2025-11-29
**Version**: 0.1.0 (Planning Phase)
**Next Review**: After Phase 1 implementation
