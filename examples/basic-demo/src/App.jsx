import { useState } from 'react';
import { Subliminal, useSubliminal } from 'subliminal-eye';

// Component to display metrics
const MetricsDisplay = () => {
    const metrics = useSubliminal();

    return (
        <div style={{
            position: 'fixed',
            top: '20px',
            left: '20px',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            padding: '20px',
            borderRadius: '10px',
            zIndex: 100,
            minWidth: '200px'
        }}>
            <h3 style={{ marginTop: 0 }}>Live Metrics</h3>
            <div style={{ display: 'grid', gap: '10px' }}>
                <div>
                    <label style={{ color: '#aaa', fontSize: '12px' }}>Emotion</label>
                    <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                        {metrics.currentEmotion.toUpperCase()}
                        <span style={{ fontSize: '12px', marginLeft: '8px', opacity: 0.7 }}>
                            ({(metrics.emotionConfidence * 100).toFixed(0)}%)
                        </span>
                    </div>
                </div>

                <div>
                    <label style={{ color: '#aaa', fontSize: '12px' }}>Attention</label>
                    <div style={{ width: '100%', height: '6px', background: '#333', borderRadius: '3px', marginTop: '4px' }}>
                        <div style={{
                            width: `${metrics.attentionScore}%`,
                            height: '100%',
                            background: '#4CAF50',
                            borderRadius: '3px',
                            transition: 'width 0.3s ease'
                        }} />
                    </div>
                </div>

                <div>
                    <label style={{ color: '#aaa', fontSize: '12px' }}>Blink Rate</label>
                    <div>{metrics.blinkRatePerMin} bpm</div>
                </div>

                <div>
                    <label style={{ color: '#aaa', fontSize: '12px' }}>Gaze</label>
                    <div>X: {metrics.gazeX.toFixed(2)} / Y: {metrics.gazeY.toFixed(2)}</div>
                </div>
            </div>
        </div>
    );
};

function App() {
    const [isCameraOn, setIsCameraOn] = useState(false);

    return (
        <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
            {/* Metrics Overlay */}
            {isCameraOn && <MetricsDisplay />}

            {/* Main Subliminal Component */}
            <Subliminal
                isCameraOn={isCameraOn}
                onCameraToggle={() => setIsCameraOn(!isCameraOn)}
                analysisFrequency={30}
            />

            {/* Intro Overlay */}
            {!isCameraOn && (
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center',
                    pointerEvents: 'none',
                    zIndex: 10
                }}>
                    <h1>Subliminal Eye Demo</h1>
                    <p>Click the camera icon to start</p>
                </div>
            )}
        </div>
    );
}

export default App;
