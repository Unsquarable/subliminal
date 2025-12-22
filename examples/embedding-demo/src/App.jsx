import { useState, useEffect } from 'react'
import { DynamicEyeLogo, SubliminalProvider, useSubliminalContext, setMediaPipeBasePath } from 'subliminal-eye'

// Configure MediaPipe base path (files are copied to public/mediapipe by postinstall script)
setMediaPipeBasePath('/mediapipe')

// Component that uses the context
function EyeFromContext() {
  const { isCameraOn, gazeX, gazeY, isBlinking, mood, toggleCamera } = useSubliminalContext()

  return (
    <div style={styles.section}>
      <h2 style={styles.sectionTitle}>Using SubliminalProvider Context</h2>
      <p style={styles.description}>
        This eye is controlled by the SubliminalProvider context. Click the button to toggle camera state.
      </p>
      <div style={styles.eyeContainer}>
        <DynamicEyeLogo
          size={120}
          isOpen={isCameraOn}
          isFocused={true}
          isBlinking={isBlinking}
          gazeX={gazeX}
          gazeY={gazeY}
          currentEmotion={mood}
        />
      </div>
      <div style={styles.controls}>
        <button onClick={toggleCamera} style={styles.button}>
          {isCameraOn ? 'Turn Camera Off' : 'Turn Camera On'}
        </button>
        <div style={styles.metrics}>
          <div>Gaze: ({gazeX.toFixed(2)}, {gazeY.toFixed(2)})</div>
          <div>Blinking: {isBlinking ? 'Yes' : 'No'}</div>
          <div>Mood: {mood}</div>
        </div>
      </div>
    </div>
  )
}

// Standalone component with manual props
function StandaloneEye() {
  const [size, setSize] = useState(72)
  const [isOpen, setIsOpen] = useState(true)
  const [isFocused, setIsFocused] = useState(true)
  const [isBlinking, setIsBlinking] = useState(false)
  const [gazeX, setGazeX] = useState(0.5)
  const [gazeY, setGazeY] = useState(0.5)
  const [emotion, setEmotion] = useState('neutral')

  // Simulate gaze movement
  useEffect(() => {
    const interval = setInterval(() => {
      setGazeX(prev => {
        const newX = prev + (Math.random() - 0.5) * 0.1
        return Math.max(0, Math.min(1, newX))
      })
      setGazeY(prev => {
        const newY = prev + (Math.random() - 0.5) * 0.1
        return Math.max(0, Math.min(1, newY))
      })
    }, 100)
    return () => clearInterval(interval)
  }, [])

  // Simulate blinking
  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true)
      setTimeout(() => setIsBlinking(false), 150)
    }, 3000 + Math.random() * 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={styles.section}>
      <h2 style={styles.sectionTitle}>Standalone DynamicEyeLogo Component</h2>
      <p style={styles.description}>
        This eye is controlled directly via props. Adjust the controls below to test all features.
      </p>
      <div style={styles.eyeContainer}>
        <DynamicEyeLogo
          size={size}
          isOpen={isOpen}
          isFocused={isFocused}
          isBlinking={isBlinking}
          gazeX={gazeX}
          gazeY={gazeY}
          currentEmotion={emotion}
        />
      </div>
      <div style={styles.controls}>
        <div style={styles.controlGroup}>
          <label style={styles.label}>
            Size: {size}px
            <input
              type="range"
              min="32"
              max="200"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              style={styles.slider}
            />
          </label>
        </div>
        <div style={styles.controlGroup}>
          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={isOpen}
              onChange={(e) => setIsOpen(e.target.checked)}
              style={styles.checkbox}
            />
            Is Open
          </label>
          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={isFocused}
              onChange={(e) => setIsFocused(e.target.checked)}
              style={styles.checkbox}
            />
            Is Focused
          </label>
          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={isBlinking}
              onChange={(e) => setIsBlinking(e.target.checked)}
              style={styles.checkbox}
            />
            Is Blinking
          </label>
        </div>
        <div style={styles.controlGroup}>
          <label style={styles.label}>
            Gaze X: {gazeX.toFixed(2)}
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={gazeX}
              onChange={(e) => setGazeX(Number(e.target.value))}
              style={styles.slider}
            />
          </label>
          <label style={styles.label}>
            Gaze Y: {gazeY.toFixed(2)}
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={gazeY}
              onChange={(e) => setGazeY(Number(e.target.value))}
              style={styles.slider}
            />
          </label>
        </div>
        <div style={styles.controlGroup}>
          <label style={styles.label}>
            Emotion:
            <select
              value={emotion}
              onChange={(e) => setEmotion(e.target.value)}
              style={styles.select}
            >
              <option value="neutral">Neutral</option>
              <option value="happy">Happy</option>
              <option value="sad">Sad</option>
              <option value="angry">Angry</option>
              <option value="surprised">Surprised</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  )
}

// Main App component
function App() {
  return (
    <SubliminalProvider>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>DynamicEyeLogo Embedding Demo</h1>
          <p style={styles.subtitle}>
            Testing DynamicEyeLogo and SubliminalProvider from GitHub release
          </p>
        </header>

        <div style={styles.content}>
          <StandaloneEye />
          <EyeFromContext />
        </div>

        <footer style={styles.footer}>
          <p>
            ✅ All imports working correctly!<br />
            Package: <code>subliminal-eye@github:modellingDH/subliminal</code>
          </p>
        </footer>
      </div>
    </SubliminalProvider>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
    color: 'white',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '10px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
  },
  subtitle: {
    fontSize: '1.1rem',
    opacity: 0.9,
  },
  content: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
    gap: '40px',
    marginBottom: '40px',
  },
  section: {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '16px',
    padding: '30px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    marginBottom: '10px',
    color: '#333',
  },
  description: {
    color: '#666',
    marginBottom: '20px',
    lineHeight: '1.6',
  },
  eyeContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    borderRadius: '12px',
    marginBottom: '20px',
  },
  controls: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  controlGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    fontSize: '14px',
    color: '#333',
    fontWeight: '500',
  },
  slider: {
    width: '100%',
    marginTop: '5px',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: '#333',
    cursor: 'pointer',
  },
  checkbox: {
    cursor: 'pointer',
  },
  select: {
    padding: '8px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '14px',
    marginTop: '5px',
    cursor: 'pointer',
  },
  button: {
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  metrics: {
    marginTop: '15px',
    padding: '15px',
    background: '#f8f9fa',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#666',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  footer: {
    textAlign: 'center',
    color: 'white',
    padding: '20px',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    backdropFilter: 'blur(10px)',
  },
}

export default App

