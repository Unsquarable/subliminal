# Subliminal Camera Test

A minimal test project to verify camera access, face recognition, and landmark detection with the `subliminal-eye` package.

## Purpose

This project is designed to:
- ✅ Test camera access and permissions
- ✅ Verify face detection is working
- ✅ Check landmark detection and gaze tracking
- ✅ Debug MediaPipe initialization issues
- ✅ Monitor video element state and readiness

## Setup

1. **Install dependencies:**

```bash
npm install
```

2. **Copy MediaPipe files:**

After installation, copy MediaPipe files from the built package:

```bash
# Copy MediaPipe WASM and model files
cp -r node_modules/subliminal-eye/dist/mediapipe public/mediapipe
```

Or use the postinstall script (if available):

```bash
npm run postinstall
```

3. **Start the dev server:**

```bash
npm run dev
```

4. **Open in browser:**

Navigate to `http://localhost:5173` (or the port shown in terminal)

## What to Test

1. **Camera Access:**
   - Click "Start Camera" button
   - Grant camera permissions if prompted
   - Check logs for camera initialization messages

2. **Face Detection:**
   - Position yourself in front of the camera
   - Wait for "Face detected!" message in logs
   - Check status indicator turns green

3. **Landmarks & Gaze:**
   - Once face is detected, check metrics panel
   - Gaze X/Y should update as you move your eyes
   - Blink detection should trigger when you blink

4. **Video Element:**
   - Check logs for video element state
   - Should see "Video loaded!" and "Video playing!" messages
   - Video dimensions should be logged

## Troubleshooting

### Camera not starting
- Check browser console for errors
- Verify camera permissions are granted
- Check if another app is using the camera
- Look for "Camera access granted" in logs

### Face not detected
- Ensure good lighting
- Position face in center of camera view
- Check MediaPipe files are accessible at `/mediapipe`
- Verify video element is playing (check logs)

### MediaPipe errors
- Check browser console for 404 errors
- Verify MediaPipe files are in `public/mediapipe`
- Check network tab for failed requests to `/mediapipe/wasm/*`
- Ensure `setMediaPipeBasePath('/mediapipe')` is called before using face detection

### Video element issues
- Check logs for video element state
- Verify video element is in DOM (should be `true`)
- Check video dimensions (should be > 0 when camera is active)
- Ensure video element is not hidden with `display: none` (use `opacity: 0` instead)

## File Structure

```
camera-test/
├── src/
│   ├── App.jsx          # Main test component
│   ├── App.css          # Styles
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── public/
│   └── mediapipe/       # MediaPipe WASM and model files (copied after install)
├── package.json
├── vite.config.js       # Vite config with MediaPipe serving
└── README.md
```

## Expected Behavior

1. **On page load:**
   - Camera is OFF
   - Face status: NOT DETECTED
   - Metrics show N/A values

2. **After clicking "Start Camera" (recommended UX):**
   - Camera button turns red ("Stop Camera")
   - Logs show "Camera: ON"
   - Logs show "Requesting camera access..."
   - Logs show "Camera access granted"
   - Logs show video element state updates
   - Logs show "Video loaded!" and "Video playing!"

> **Why user click is required?**  
> Modern browsers (Chrome, Safari, Firefox) often require a **user gesture** (click/tap) before allowing `getUserMedia` to start. Automatically starting the camera on page load can be blocked or show extra permission prompts. For a resilient module, follow this pattern: let the host app trigger camera start/stop via an explicit interaction, while Subliminal handles video, MediaPipe, and metrics once the camera is on.

3. **After face is detected:**
   - Status shows "Face: DETECTED" (green)
   - Logs show "✅ Face detected!"
   - Metrics start updating with real values
   - Gaze X/Y values change as you move your eyes
   - Blink detection works

## Notes

- The video element is hidden (1px × 1px, opacity 0) but must be in the DOM
- MediaPipe requires the video element to be playing for face detection
- All logs are timestamped for debugging
- Metrics update in real-time when face is detected

