# Subliminal - Dynamic Eye Visualization with Emotion Detection

A real-time eye visualization system that mirrors non-verbal communication through facial expression analysis and eye tracking using MediaPipe.

## Overview

Subliminal creates a dynamic, animated eye that responds to your facial expressions and gaze in real-time. The system detects and visualizes:
- **Emotions**: Happy, sad, angry, surprised
- **Cognitive States**: Thinking (enlarged pupils), focused (shrunken pupils)
- **Eye Movements**: Gaze tracking, blinking, pupil dilation
- **Attention Metrics**: Focus state, tiredness, attention score

## Features

### Emotion-Based Eye Expressions

The eye dynamically changes shape based on detected emotions:

- **😊 Happy** - Lower eyelid raises creating a squinting smile effect
- **😢 Sad** - Upper eyelid lowers for droopy, tired appearance  
- **😠 Angry** - Both eyelids tense creating a narrowed, intense glare
- **😲 Surprised** - Maximum eye opening with wide-eyed expression

### Cognitive State Visualization  

Pupil size adapts to cognitive load:

- **● Thinking** - Enlarged pupils (1.4x) indicating cognitive processing
- **• Focused** - Shrunken pupils (0.6x) showing intense concentration

### Real-Time Face Tracking

- **Gaze Following**: Eye pupil tracks your gaze direction
- **Blink Mirroring**: Eye blinks when you blink
- **Eyelid Mirroring**: Natural eyelid movement follows your expressions
- **Smooth Animations**: 5-second transitions for organic, natural movement

## Tech Stack

- **Frontend**: React 18 with Vite
- **Face Detection**: MediaPipe Face Landmarker
- **Styling**: Tailwind CSS
- **Eye Rendering**: SVG with dynamic transformations
- **State Management**: React hooks with `useRef` for real-time updates

## Project Structure

```
subliminal/
├── src/
│   ├── components/
│   │   └── DynamicEyeLogo.jsx       # Main eye SVG component
│   ├── services/
│   │   ├── vision/
│   │   │   └── faceLandmarker.js    # MediaPipe face detection
│   │   └── metrics/
│   │       └── engine.js             # Emotion & metrics processing
│   └── pages/
│       └── subliminal.jsx            # Main application page
├── public/
│   └── models/                       # MediaPipe ML models
└── README.md
```

## How It Works

### 1. Face Detection
MediaPipe's Face Landmarker processes webcam frames to extract:
- 478 facial landmarks
- 52 facial blendshapes (expressions)
- Eye iris positions

### 2. Emotion Detection
The metrics engine analyzes blendshapes using weighted scoring:

```javascript
// Example: Happy emotion detection
happyScore = mouthSmileLeft * 0.7 + cheekSquintLeft * 0.3
```

Emotions activate when:
- Confidence > 60%
- Duration ≥ 0.5 seconds

### 3. Eye Rendering
The `DynamicEyeLogo` component:
- Maps emotions to eyelid positions (0-1 range)
- Scales pupil size based on cognitive state
- Applies smooth 5-second CSS transitions
- Clips iris/pupil within eye bounds using SVG `clipPath`

### 4. Eyelid Position Mapping

| State | Upper Eyelid | Lower Eyelid | Pupil Scale |
|-------|-------------|--------------|-------------|
| Neutral | 0.5 | 0.5 | 1.0 |
| Happy | 0.6 | 0.85 | 1.0 |
| Sad | 0.15 | 0.45 | 1.0 |
| Angry | 0.25 | 0.7 | 1.0 |
| Surprised | 1.0 | 0.15 | 1.0 |
| Thinking | 0.5 | 0.5 | 1.4 |
| Focused | 0.5 | 0.5 | 0.6 |

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

### Manual Emotion Testing

A debug menu (bottom-right) allows manual triggering of expressions:

- `:-|` - Clear/neutral
- `:)` - Happy
- `:'(` - Sad  
- `>:(` - Angry
- `O_O` - Surprised
- `●_●` - Thinking (enlarged pupils)
- `•_•` - Focused (shrunken pupils)

Click any button to see the eye transform. Expressions persist until cleared or another is selected.

### Camera Controls

- **Camera toggle** - Enable/disable webcam
- **Calibrate** - 9-point gaze calibration
- **Reset** - Clear calibration data

## Key Implementation Details

### Synchronous State Updates
Uses `useRef` instead of `useState` for manual emotions to ensure the video processing loop reads updates immediately:

```javascript
const manualEmotionRef = useRef(null);
// Direct assignment for instant updates
manualEmotionRef.current = 'happy';
```

### Pupil Containment
SVG `clipPath` scales with eye height to keep pupil/iris within bounds:

```jsx
<clipPath id="eyeClip">
  <ellipse cx="50" cy="50" rx="45" ry={finalEyeHeight} />
</clipPath>
```

### Smooth Transitions
All eye transformations use 5-second ease-in-out transitions:

```css
transition: ry 5s ease-in-out, r 5s ease-in-out
```

## Performance

- **Frame Rate**: ~30 FPS (limited by MediaPipe processing)
- **Emotion Detection**: <1ms per frame
- **Total Overhead**: Minimal, runs smoothly on modern hardware

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support  
- Safari: ⚠️ MediaPipe model loading may require CORS configuration

## Future Enhancements

- [ ] Multiple emotion blending (e.g., happy + surprised)
- [ ] Asymmetric eyelid control for more nuanced expressions
- [ ] Recording/playback of emotion sequences
- [ ] Customizable emotion thresholds
- [ ] Eye color and style customization

## Credits

- **MediaPipe** - Google's ML framework for face detection
- **React** - UI framework
- **Vite** - Build tool

## License

MIT License

---

**Built with ❤️ using MediaPipe and React**
