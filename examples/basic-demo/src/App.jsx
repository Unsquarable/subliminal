import { useState } from 'react';
import { Subliminal, useSubliminalContext } from 'subliminal-eye';

// Component to display metrics from context
const MetricsDisplay = () => {
    const metrics = useSubliminalContext();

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
                    <label style={{ color: '#aaa', fontSize: '12px' }}>Mood</label>
                    <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                        {(metrics.mood || 'neutral').toUpperCase()}
                    </div>
                </div>

                <div>
                    <label style={{ color: '#aaa', fontSize: '12px' }}>Gaze</label>
                    <div>X: {metrics.gazeX?.toFixed(2) || '0.50'} / Y: {metrics.gazeY?.toFixed(2) || '0.50'}</div>
                </div>

                <div>
                    <label style={{ color: '#aaa', fontSize: '12px' }}>Blinking</label>
                    <div>{metrics.isBlinking ? 'Yes' : 'No'}</div>
                </div>

                <div>
                    <label style={{ color: '#aaa', fontSize: '12px' }}>Camera</label>
                    <div>{metrics.isCameraOn ? 'On' : 'Off'}</div>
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
