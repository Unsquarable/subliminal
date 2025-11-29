import React from 'react';
import {
    useSubliminal,
    SubliminalEye,
    ControlMenu,
    EmotionDebugMenu
} from 'subliminal-eye';
import './App.css';

function App() {
    // Initialize the hook to get all the state and controls
    const {
        metrics,
        isCameraOn,
        toggleCamera,
        isCalibrating,
        setIsCalibrating,
        calibrationStep,
        handleCalibrationClick,
        resetCalibration,
        showGazePointer,
        setShowGazePointer,
        videoRef,
        setManualEmotion,
        CALIBRATION_DOTS
    } = useSubliminal({
        initialIsCameraOn: false,
        analysisFrequency: 30
    });

    return (
        <div className="app-layout">
            {/* Header */}
            <header className="app-header">
                <h1>Custom Layout Demo</h1>
                <p>Modular Components Example</p>
            </header>

            {/* Main Content */}
            <div className="app-content">

                {/* Sidebar with Controls */}
                <aside className="app-sidebar">
                    <section className="control-section">
                        <h2>Controls</h2>
                        <div className="control-wrapper">
                            <ControlMenu
                                isCameraOn={isCameraOn}
                                toggleCamera={toggleCamera}
                                showGazePointer={showGazePointer}
                                setShowGazePointer={setShowGazePointer}
                                setIsCalibrating={setIsCalibrating}
                                resetCalibration={resetCalibration}
                            />
                        </div>
                    </section>

                    <section className="control-section">
                        <h2>Debug Emotions</h2>
                        <div className="control-wrapper">
                            <EmotionDebugMenu setManualEmotion={setManualEmotion} />
                        </div>
                    </section>

                    <section className="metrics-section">
                        <h2>Metrics</h2>
                        <div className="metrics-grid">
                            <div className="metric">
                                <span className="metric-label">Attention</span>
                                <span className="metric-value">{Math.round(metrics.attentionScore)}%</span>
                            </div>
                            <div className="metric">
                                <span className="metric-label">Emotion</span>
                                <span className="metric-value">{metrics.currentEmotion}</span>
                            </div>
                            <div className="metric">
                                <span className="metric-label">Blink Rate</span>
                                <span className="metric-value">{metrics.blinkRate}/min</span>
                            </div>
                            <div className="metric">
                                <span className="metric-label">Gaze X</span>
                                <span className="metric-value">{metrics.gazeX.toFixed(2)}</span>
                            </div>
                            <div className="metric">
                                <span className="metric-label">Gaze Y</span>
                                <span className="metric-value">{metrics.gazeY.toFixed(2)}</span>
                            </div>
                        </div>
                    </section>
                </aside>

                {/* Eye Component in the Center */}
                <main className="app-main">
                    <div className="eye-container">
                        <SubliminalEye
                            metrics={metrics}
                            isCameraOn={isCameraOn}
                            videoRef={videoRef}
                            isCalibrating={isCalibrating}
                            calibrationStep={calibrationStep}
                            handleCalibrationClick={handleCalibrationClick}
                            CALIBRATION_DOTS={CALIBRATION_DOTS}
                            showGazePointer={showGazePointer}
                            setIsCalibrating={setIsCalibrating}
                            scale={2.5}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}

export default App;
