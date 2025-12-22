# DynamicEyeLogo Embedding Demo

This example project demonstrates how to embed and use `DynamicEyeLogo` and `SubliminalProvider` from the GitHub release of `subliminal-eye`.

## Purpose

This demo serves as an **isolation test** to verify:
- ✅ All exports work correctly (`DynamicEyeLogo`, `SubliminalProvider`, `useSubliminalContext`)
- ✅ No missing dependencies
- ✅ TypeScript types are properly exported
- ✅ The package can be consumed from GitHub releases
- ✅ All component props work as expected

## Installation

```bash
cd examples/embedding-demo
npm install
```

This will:
1. Install `subliminal-eye` from the GitHub release:
   ```json
   "subliminal-eye": "github:modellingDH/subliminal"
   ```
2. Automatically copy MediaPipe WASM files from `node_modules/subliminal-eye/dist/mediapipe` to `public/mediapipe` (via `postinstall` script)

**Note:** The MediaPipe files are required for face detection. They're automatically copied to your `public` folder during installation.

## Running

```bash
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## What's Tested

### 1. Standalone DynamicEyeLogo Component
- All props: `size`, `isOpen`, `isFocused`, `isBlinking`, `gazeX`, `gazeY`, `currentEmotion`
- Interactive controls to test each prop
- Simulated gaze movement and blinking

### 2. SubliminalProvider Context
- `useSubliminalContext()` hook
- Context values: `isCameraOn`, `gazeX`, `gazeY`, `isBlinking`, `mood`, `toggleCamera`
- DynamicEyeLogo component consuming context values

## Expected Behavior

1. **Standalone Eye**: Should render with all controls working. The eye should:
   - Respond to size changes
   - Open/close based on `isOpen`
   - Show/hide based on `isFocused`
   - Blink when `isBlinking` is true
   - Move pupil based on `gazeX` and `gazeY`
   - Change appearance based on `currentEmotion`

2. **Context Eye**: Should render and respond to:
   - Camera toggle button
   - Context state changes

3. **No Console Errors**: All imports should resolve without errors.

## Troubleshooting

If you see import errors:
1. Make sure the GitHub tag exists
2. Try deleting `node_modules` and `package-lock.json`, then `npm install` again
3. Check that the package has been built and `dist/` folder exists in the release

If the eye doesn't render:
1. Check browser console for errors
2. Verify React version matches peer dependencies (^19.2.0)
3. Ensure all required dependencies are installed

## Next Steps

Once this demo works, you can:
1. Copy the import pattern to your main app
2. Use `DynamicEyeLogo` as a drop-in replacement
3. Integrate `SubliminalProvider` for future biometric features
