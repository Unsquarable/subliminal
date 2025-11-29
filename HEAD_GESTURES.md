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

## Technical Implementation Details

### Architecture Overview

The gesture recognition system consists of four main components:

1. **HeadPoseTracker**: Extracts 3D head orientation from MediaPipe landmarks
2. **GestureDetector**: Analyzes temporal patterns to identify gestures
3. **CulturalMapper**: Interprets gestures based on cultural context
4. **EyeAnimator**: Mirrors detected gestures with the dynamic eye

### Component 1: Head Pose Tracker

**Purpose**: Convert MediaPipe face landmarks into head pose (pitch, yaw, roll)

**Implementation Approach**:

```javascript
class HeadPoseTracker {
  extractPose(faceLandmarks) {
    // Use landmarks: nose tip, forehead, chin, left/right ears
    const noseTip = faceLandmarks[1];
    const forehead = faceLandmarks[10];
    const chin = faceLandmarks[152];
    const leftEar = faceLandmarks[234];
    const rightEar = faceLandmarks[454];
    
    // Calculate rotation angles using OpenCV PnP algorithm equivalent
    const pitch = calculatePitch(noseTip, forehead, chin); // Up/down tilt
    const yaw = calculateYaw(leftEar, rightEar, noseTip);   // Left/right rotation
    const roll = calculateRoll(leftEar, rightEar);         // Side tilt
    
    return { pitch, yaw, roll, timestamp: performance.now() };
  }
}
```

**Key Metrics**:

- **Pitch**: -90° (looking down) to +90° (looking up)
- **Yaw**: -90° (turned left) to +90° (turned right)
- **Roll**: -45° (tilted left) to +45° (tilted right)

### Component 2: Gesture Detector

**Purpose**: Identify gesture patterns from head pose time series

**Circular Buffer**:

```javascript
class CircularBuffer {
  constructor(maxSize, fps = 30) {
    this.maxSize = maxSize; // e.g., 60 frames = 2 seconds at 30fps
    this.data = [];
  }
  
  add(pose) {
    this.data.push(pose);
    if (this.data.length > this.maxSize) {
      this.data.shift();
    }
  }
  
  getWindow(duration) {
    // Return last N frames for specific duration
    const frameCount = Math.floor(duration / (1000 / 30));
    return this.data.slice(-frameCount);
  }
}
```

**Pattern Detection Algorithm**:

1. **Smoothing**: Apply Savitzky-Golay filter to reduce noise
2. **Derivative Analysis**: Calculate velocity and acceleration
3. **Peak Detection**: Find local maxima/minima in rotation angles
4. **Frequency Analysis**: Fast Fourier Transform (FFT) for oscillation detection
5. **Template Matching**: Compare against known gesture patterns

**Example: Vertical Nod Detection**

```javascript
detectVerticalNod(poseHistory) {
  // 1. Extract pitch values (up/down motion)
  const pitchValues = poseHistory.map(pose => pose.pitch);
  
  // 2. Find peaks (upward) and troughs (downward)
  const peaks = findPeaks(pitchValues, minAmplitude = 5); // degrees
  const troughs = findTroughs(pitchValues, minAmplitude = 5);
  
  // 3. Check for alternating pattern
  if (peaks.length >= 1 && troughs.length >= 1) {
    // 4. Verify timing (not too slow, not too fast)
    const duration = poseHistory[poseHistory.length - 1].timestamp - poseHistory[0].timestamp;
    const frequency = (peaks.length + troughs.length) / (duration / 1000);
    
    if (frequency >= 0.5 && frequency <= 3.0) { // 0.5-3 Hz
      return {
        type: 'verticalNod',
        confidence: 0.95,
        speed: frequency > 2 ? 'quick' : frequency < 1 ? 'slow' : 'normal',
        oscillations: Math.min(peaks.length, troughs.length)
      };
    }
  }
  
  return null;
}
```

**Example: Head Wobble Detection** (Advanced)

```javascript
detectHeadWobble(poseHistory) {
  // Wobble is side-to-side roll motion with specific arc pattern
  const rollValues = poseHistory.map(pose => pose.roll);
  
  // 1. Check for oscillating roll (side-to-side)
  const oscillations = countZeroCrossings(rollValues);
  
  // 2. Verify amplitude is moderate (not a full shake)
  const amplitude = Math.max(...rollValues) - Math.min(...rollValues);
  
  // 3. Check for characteristic arc pattern (smooth, not jerky)
  const smoothness = calculateSmoothness(rollValues); // Low jerk
  
  if (oscillations >= 2 && amplitude > 5 && amplitude < 15 && smoothness > 0.7) {
    // Speed determines meaning: fast = yes, slow = maybe
    const speed = oscillations / (duration / 1000);
    
    return {
      type: 'headWobble',
      confidence: 0.85,
      speed: speed > 2 ? 'fast' : 'slow',
      meaning: speed > 2 ? 'yes' : 'maybe' // Context-dependent
    };
  }
  
  return null;
}
```

### Component 3: Cultural Mapper (Observation-Based)

**Purpose**: Translate raw gestures to semantic meanings based on **observed user behavior**, NOT appearance

**Important**: This system does NOT use facial appearance, ethnicity, or any demographic data to determine cultural context. Instead, it:

1. Starts with a neutral/western default
2. Observes which gestures the user performs most frequently
3. Detects ambiguous patterns (e.g., does nod consistently mean yes or no?)
4. Adapts interpretation based on observed patterns

**Observation-Based Learning**:

```javascript
class CulturalMapper {
  constructor() {
    this.context = 'neutral'; // Start neutral
    this.gestureHistory = [];
    this.ambiguityScores = {
      verticalNod: { yesCount: 0, noCount: 0 },
      horizontalShake: { yesCount: 0, noCount: 0 }
    };
  }
  
  recordGesture(gesture, userFeedback = null) {
    // Track gesture patterns over time
    this.gestureHistory.push({
      type: gesture.type,
      timestamp: Date.now(),
      feedback: userFeedback // Optional: explicit user correction
    });
    
    // Analyze patterns after collecting enough data
    if (this.gestureHistory.length >= 10) {
      this.analyzePatterns();
    }
  }
  
  analyzePatterns() {
    // Look for cultural patterns in gesture usage
    // Example: If user consistently uses upward nod, might be Greek
    // Example: If nod/shake seem inverted, might be Bulgarian
    
    const recentGestures = this.gestureHistory.slice(-20);
    
    // Check for Bulgarian pattern (inverted nod/shake)
    // This would require additional context/feedback mechanism
    // For now, we simply track frequency and let user override if needed
  }
  
  interpret(gesture) {
    // Default interpretation based on current context
    const defaultMeaning = this.getDefaultMeaning(gesture.type);
    
    return {
      ...gesture,
      meaning: defaultMeaning,
      culturalContext: this.context,
      confidence: gesture.confidence
    };
  }
  
  getDefaultMeaning(gestureType) {
    // Neutral/Western defaults
    const defaults = {
      verticalNod: 'yes',
      horizontalShake: 'no',
      headTilt: 'unsure',
      singleNod: 'acknowledgment'
    };
    
    return defaults[gestureType] || 'unknown';
  }
  
  // Allow user to explicitly set cultural context if they prefer
  setContext(context) {
    this.context = context;
  }
}
```

**Key Principle**: Culture detection is **ONLY** used when absolutely necessary to disambiguate gestures. The system:

- Defaults to neutral/western interpretation
- **Never** makes assumptions based on user appearance
- Learns from observed gesture patterns over time
- Allows explicit user override via settings
- Only applies cultural mapping when gesture is genuinely ambiguous

### Component 4: Eye Animator (Dynamic Eye Response)

**Purpose**: The dynamic eye mirrors detected head gestures to provide visual feedback

This creates a **two-way communication loop**:

1. User makes a head gesture
2. System detects the gesture
3. Eye animates to mirror/acknowledge the gesture

---

## Dynamic Eye Response Mapping

### Gesture-to-Eye Animation Table

| User Head Gesture | Dynamic Eye Response | Animation Details | Duration | Purpose |
|------------------|---------------------|------------------|----------|---------|
| **Vertical Nod (Yes)** | **Single deliberate blink** | Slow, smooth eyelid close and open | 400ms | Confirm "yes" acknowledgment |
| **Horizontal Shake (No)** | **Double quick blinks** | Two rapid blinks in succession | 200ms each | Indicate "no" understanding |
| **Multiple Quick Nods (Eager Yes)** | **Rapid blinking** | 3-4 quick blinks | 150ms each | Mirror enthusiasm |
| **Slow Deliberate Nod (Thoughtful Yes)** | **Long, slow blink** | Prolonged eyelid closure | 800ms | Mirror contemplation |
| **Head Tilt (I don't know)** | **Eye roll to same side** | Pupil shifts to match head tilt direction<br>Slight squint | 500ms | Mirror confusion/curiosity |
| **Head Turn Away (Disagreement)** | **Eye averts same direction** | Pupil turns to match head direction<br>Eyelid half-closes (disinterest) | 600ms | Show understanding of disagreement |
| **Head Wobble (Yes/Maybe)** | **Wobble pupil motion** | Pupil oscillates side-to-side gently<br>Small arc pattern | 1000ms | Mirror the wobble gesture |
| **Head Bow (Respect)** | **Downcast gaze + slow blink** | Pupil looks down<br>Eyelids close slowly in reverence | 1200ms | Show respect/acknowledgment |
| **Chin Thrust Up (No - Mediterranean)** | **Upward glance + quick blink** | Pupil looks up briefly<br>Single quick blink | 400ms | Acknowledge Mediterranean "no" |
| **Upward Nod (No - Greek)** | **Eye squint + micro-shake** | Slight eyelid squint<br>Tiny horizontal pupil shake | 300ms | Recognize Greek "no" gesture |
| **Figure-8 Wobble (Strong Yes)** | **Sparkle animation** | Pupil enlarges<br>Iris brightens<br>Multiple quick blinks | 1500ms | Show excitement/strong agreement |
| **Head Shake with Tsk** | **Exaggerated double blink** | Two strong blinks<br>Eyelids close more firmly | 300ms each | Emphasize strong negation |

### Animation Principles

**1. Mirroring**

- Eye movements should **match the direction** of head gestures
- Speed of eye animation should **correlate with gesture speed**
- Intensity of eye animation should **reflect gesture intensity**

**2. Clarity**

- Each gesture should have a **distinct eye response**
- Animations should be **easily distinguishable** from each other
- Use combination of: blink pattern, pupil movement, eyelid state, duration

**3. Cultural Sensitivity**

- Eye responses adapt to cultural context settings
- Bulgarian mode: swap yes/no animations
- Greek mode: recognize upward nod as "no" with appropriate eye response

**4. Feedback Timing**

- Eye response should occur **within 100ms** of gesture detection
- Animation should **complete before next gesture** can be detected
- No animation stacking (queue gestures if rapid succession)

### Implementation: Eye Animation System

```javascript
class EyeAnimator {
  constructor(dynamicEyeRef) {
    this.eye = dynamicEyeRef;
    this.currentAnimation = null;
    this.queue = [];
  }
  
  mirrorGesture(gesture) {
    const animation = this.getAnimationForGesture(gesture);
    
    if (this.currentAnimation) {
      // Queue if busy
      this.queue.push(animation);
    } else {
      this.playAnimation(animation);
    }
  }
  
  getAnimationForGesture(gesture) {
    const animations = {
      verticalNod: {
        action: 'blink',
        duration: 400,
        intensity: gesture.speed === 'slow' ? 0.8 : 0.5,
      },
      horizontalShake: {
        action: 'doubleBlink',
        duration: 400,
        blinkInterval: 200,
      },
      headTilt: {
        action: 'rollEye',
        direction: gesture.direction, // 'left' or 'right'
        duration: 500,
      },
      headWobble: {
        action: 'wobblePupil',
        oscillations: 2,
        duration: 1000,
      },
      // ... other mappings
    };
    
    return animations[gesture.type];
  }
  
  playAnimation(animation) {
    this.currentAnimation = animation;
    
    switch (animation.action) {
      case 'blink':
        this.animateBlink(animation.duration, animation.intensity);
        break;
      case 'doubleBlink':
        this.animateDoubleBlink(animation.blinkInterval);
        break;
      case 'rollEye':
        this.animateEyeRoll(animation.direction, animation.duration);
        break;
      case 'wobblePupil':
        this.animatePupilWobble(animation.oscillations, animation.duration);
        break;
    }
  }
  
  animateBlink(duration, intensity) {
    const closeTime = duration * 0.4;
    const openTime = duration * 0.6;
    
    // Close eyelids
    this.eye.setEyelidOpenness(1.0 - intensity, closeTime);
    
    setTimeout(() => {
      // Open eyelids
      this.eye.setEyelidOpenness(1.0, openTime);
      this.onAnimationComplete();
    }, closeTime);
  }
  
  animateDoubleBlink(interval) {
    this.animateBlink(interval, 0.5);
    
    setTimeout(() => {
      this.animateBlink(interval, 0.5);
    }, interval + 50);
  }
  
  animateEyeRoll(direction, duration) {
    const targetX = direction === 'left' ? 0.2 : 0.8;
    const targetY = 0.7; // Slightly up
    
    // Move pupil to direction
    this.eye.setPupilPosition(targetX, targetY, duration * 0.5);
    
    setTimeout(() => {
      // Return to center
      this.eye.setPupilPosition(0.5, 0.5, duration * 0.5);
      this.onAnimationComplete();
    }, duration * 0.5);
  }
  
  animatePupilWobble(oscillations, duration) {
    const interval = duration / (oscillations * 2);
    let count = 0;
    
    const wobble = setInterval(() => {
      const pupilX = count % 2 === 0 ? 0.4 : 0.6;
      this.eye.setPupilPosition(pupilX, 0.5, interval);
      count++;
      
      if (count >= oscillations * 2) {
        clearInterval(wobble);
        this.eye.setPupilPosition(0.5, 0.5, interval);
        this.onAnimationComplete();
      }
    }, interval);
  }
  
  onAnimationComplete() {
    this.currentAnimation = null;
    
    // Play next queued animation
    if (this.queue.length > 0) {
      const next = this.queue.shift();
      this.playAnimation(next);
    }
  }
}
```

### Advanced Eye Responses

**Confidence-Based Intensity**

- High confidence (>0.9): Full animation
- Medium confidence (0.7-0.9): 70% intensity
- Low confidence (<0.7): Subtle animation (50% intensity)

**Emotion Integration**

- If gesture detected while emotion is active, blend animations
- Example: "Happy" emotion + "Yes" nod = Bigger pupil dilation during blink

**Contextual Responses**

- First gesture of session: Slower, more pronounced animation (teaching mode)
- Repeated gestures: Faster, more subtle responses (user knows the system)
- Rapid gestures: Queue prevention with cooldown (max 1 gesture per second)

---

## Integration with Existing Emotion System

The eye's gesture responses should **complement, not conflict with** existing emotion expressions:

| Scenario | Behavior |
|----------|----------|
| User nods "yes" while eye shows "happy" | Blink animation plays, then returns to happy state |
| User shakes "no" while eye shows "sad" | Double blink plays, sadness intensifies slightly |
| User shows confusion while eye is "focused" | Eye breaks focus, performs tilt animation, returns to attentive state |
| Rapid gesture during active emotion | Short, subtle acknowledgment without fully interrupting emotion |

**Priority System**:

1. **Manual emotion override** (from debug menu) - Highest priority
2. **Detected head gesture** - High priority (interrupts auto emotions)
3. **Detected facial emotion** - Medium priority
4. **Blink/gaze from face tracking** - Low priority (always active)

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
