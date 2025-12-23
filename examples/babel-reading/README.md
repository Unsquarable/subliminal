# Babel Reading Demo

An example showing the Subliminal Eye "reading" from a 3D book, with head gesture control for page navigation.

## Features

- **Reading Animation**: The eye scans across the book pages, simulating reading
- **Head Gesture Control**: Nod (yes) to flip forward, shake (no) to go back
- **3D Book**: Simplified version of [babel-catalogue](https://github.com/modellingDH/babel-catalogue)
- **Face Detection**: Book opens when face is detected

## Architecture

```
┌─────────────────┐     ┌─────────────────┐
│  useSubliminal  │────▶│ SubliminalBook  │
│  (camera/gaze)  │     │    Bridge       │
└────────┬────────┘     └────────┬────────┘
         │                       │
         ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│  DynamicEyeLogo │     │   useBookStore  │
│  (reading eye)  │     │   (Zustand)     │
└─────────────────┘     └────────┬────────┘
                                 │
                                 ▼
                        ┌─────────────────┐
                        │   Book (R3F)    │
                        │   3D component  │
                        └─────────────────┘
```

## Setup

```bash
cd examples/babel-reading
npm install
npm run dev
```

Open http://localhost:5174

## How It Works

### 1. Reading Eye Animation

The eye's gaze follows the book text with a scanning animation:

```jsx
function useReadingAnimation(isReading, speed = 3000) {
  // Scan left-to-right across lines
  // Move to next line every cycle
}
```

### 2. Gesture → Book Bridge

Head gestures are mapped to book actions:

```jsx
// Nod (yes) → flip page forward
if (meaning === 'yes') {
  flipPage('forward');
  triggerEmotion('focus');
}

// Shake (no) → flip page backward
if (meaning === 'no') {
  flipPage('backward');
  triggerEmotion('drift');
}
```

### 3. Book Store (Zustand)

Based on [babel-catalogue's bookStore](https://github.com/modellingDH/babel-catalogue):

```jsx
const { openBook, closeBook, flipPage, triggerEmotion } = useBookStore();
```

## Integration Pattern

This example demonstrates the **renderless bridge pattern** for integrating Subliminal with external UI:

```jsx
function SubliminalBookBridge() {
  const { animationState, hasFace } = useSubliminal();
  const { flipPage, triggerEmotion } = useBookStore();
  
  // Map signals → actions
  useEffect(() => { /* ... */ }, [animationState]);
  
  return null; // Renderless
}
```

## Based On

- [subliminal-eye](https://github.com/modellingDH/subliminal) - Eye visualization & gesture detection
- [babel-catalogue](https://github.com/modellingDH/babel-catalogue) - 3D book component

## License

MIT

