// Core hook
export { useSubliminal } from './hooks/useSubliminal';

// Components
export { default as Subliminal } from './components/Subliminal';
export { SubliminalEye } from './components/SubliminalEye';
export { DynamicEyeLogo } from './components/DynamicEyeLogo';

// Optional UI
export { ControlMenu } from './components/ControlMenu';
export { LayerDebugMenu } from './components/LayerDebugMenu';

// Context (lightweight wrapper, optional)
export { SubliminalProvider, useSubliminalContext } from './context/SubliminalProvider';

// Vision utilities
export { createFaceLandmarker, detectFace, setMediaPipeBasePath } from './services/vision/faceLandmarker';

