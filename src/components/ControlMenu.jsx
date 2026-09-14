import React from 'react';

export const ControlMenu = ({
    isCameraOn,
    toggleCamera,
    showGazePointer,
    setShowGazePointer,
    showPerceptionText,
    setShowPerceptionText,
    enableMultiTrack = true,
    setEnableMultiTrack,
    setIsCalibrating,
    resetCalibration,
    eyePreference = 'both',
    setEyePreference,
    onResetTutorial
}) => {
    return (
        <div
            id="control-menu-box"
            className="fixed bottom-6 right-6 flex flex-row items-center gap-3 z-50 bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90"
        >
            {/* Multi-Person Spatial Spawning vs Classic Single Eye Toggle */}
            {setEnableMultiTrack && (
                <button
                    onClick={() => setEnableMultiTrack(!enableMultiTrack)}
                    className={`p-3 rounded-xl transition-all active:scale-95 flex items-center justify-center ${
                        enableMultiTrack
                            ? 'bg-purple-600/30 text-purple-300 border border-purple-500/40'
                            : 'hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                    }`}
                    title={enableMultiTrack ? "Multi-Person Modality active (Click for Classic Single-Eye)" : "Classic Modality active (Click for Multi-Person Spawning)"}
                >
                    {enableMultiTrack ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                    )}
                </button>
            )}

            {/* Eye Perception Subtitles Toggle */}
            {setShowPerceptionText && (
                <button
                    onClick={() => setShowPerceptionText(!showPerceptionText)}
                    className={`p-3 rounded-xl transition-all active:scale-95 flex items-center justify-center ${
                        showPerceptionText
                            ? 'bg-purple-600/30 text-purple-300 border border-purple-500/40'
                            : 'hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                    }`}
                    title={showPerceptionText ? "Disable Live Perception Subtitles" : "Enable Live Perception Subtitles"}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        <line x1="8" y1="9" x2="16" y2="9" />
                        <line x1="8" y1="13" x2="13" y2="13" />
                    </svg>
                </button>
            )}
            {/* Eye Preference Toggle */}
            <button
                onClick={() => {
                    const nextPref = eyePreference === 'left' ? 'right' : (eyePreference === 'right' ? 'both' : 'left');
                    setEyePreference?.(nextPref);
                }}
                className="p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center font-bold text-sm min-w-[44px]"
                title={`Tracking: ${eyePreference === 'both' ? 'Both Eyes' : eyePreference === 'left' ? 'Left Eye' : 'Right Eye'}`}
            >
                {eyePreference === 'both' ? 'B' : eyePreference === 'left' ? 'L' : 'R'}
            </button>

            {/* Camera Toggle */}
            <button
                onClick={toggleCamera}
                className="p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center"
                title={isCameraOn ? "Turn Camera Off" : "Turn Camera On"}
            >
                {isCameraOn ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="1" y1="1" x2="23" y2="23" /><path d="M21 21l-9.1-9.1" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1" /><path d="M16 5h2a2 2 0 0 1 2 2v4" /><path d="M11 5h1l2.5-3h5" /></svg>
                )}
            </button>

            {/* Gaze Pointer Toggle */}
            <button
                onClick={() => setShowGazePointer(!showGazePointer)}
                className="p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center"
                title={showGazePointer ? "Hide Gaze Pointer" : "Show Gaze Pointer"}
            >
                {showGazePointer ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" y1="2" x2="22" y2="22" /></svg>
                )}
            </button>

            {/* Calibration Button */}
            <button
                onClick={() => setIsCalibrating(true)}
                className="p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center"
                title="Calibrate Gaze"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></svg>
            </button>

            {/* Tutorial / Help Button */}
            {onResetTutorial && (
                <button
                    onClick={onResetTutorial}
                    className="p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center font-bold text-sm min-w-[44px]"
                    title="Show tutorial"
                >
                    ?
                </button>
            )}

            {/* Reset Calibration Button */}
            <button
                onClick={() => {
                    resetCalibration();
                    window.location.reload(); // Reload to clear state fully if needed, or just rely on resetCalibration
                }}
                className="p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--danger)] transition-all active:scale-95 flex items-center justify-center"
                title="Reset Calibration"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
            </button>
        </div>
    );
};
