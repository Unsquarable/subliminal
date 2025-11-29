import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Subliminal from './Subliminal';

const SubliminalWrapper = () => {
    const context = useOutletContext();
    // Default to false/noop if context is missing (though in this app it shouldn't be)
    const isCameraOn = context?.isCameraOn ?? false;
    const toggleCamera = context?.toggleCamera ?? (() => { });

    return (
        <Subliminal
            isCameraOn={isCameraOn}
            onCameraToggle={toggleCamera}
        />
    );
};

export default SubliminalWrapper;
