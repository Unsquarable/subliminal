# Immersion - Advanced Biometric Reading App

Immersion is a next-generation reading application that uses webcam-based biometric tracking to enhance the reading experience. It features real-time eye tracking, heart rate estimation, and focus analysis to provide insights into your reading habits and state of mind.

## 🚀 Features

- **Biometric Tracking**: Real-time estimation of heart rate, blink rate, and pupil dilation using webcam feed.
- **Eye Tracking**: Gaze estimation and pupil tracking with dynamic visualization.
- **Paragraph-Level Analytics**: Track reading engagement at paragraph granularity with gaze-based highlighting.
- **NLP Analysis**: Real-time analysis of sentiment, emotion, topics, entities, and complexity for each paragraph.
- **Focus Analysis**: Tracks engagement, tiredness, and stress levels.
- **Gaze Calibration**: 9-point calibration system for accurate gaze tracking.
- **Dynamic UI**: Interactive eye logo that responds to your focus and blinks.
- **Reading Mode**: Distraction-free reading environment with customizable themes (Light, Dark, Sepia).
- **Library Management**: Browse and read books from Project Gutenberg.

## 📊 Biometric Metrics

Immersion uses **MediaPipe Face Landmarker** to extract 478 facial landmarks in real-time, which are then processed to calculate various biometric metrics. All processing happens **locally in your browser** - no data is sent to any server.

### Metrics Calculated

#### 1. **Attention Score** (0-100%)
Measures how focused you are on reading based on three factors:

- **Eye Openness (40% weight)**
  - Uses Eye Aspect Ratio (EAR) calculated from 6 eye landmarks
  - Formula: `EAR = (||p2-p6|| + ||p3-p5||) / (2 * ||p1-p4||)`
  - Threshold: EAR < 0.21 indicates closed/drowsy eyes
  - Location: `src/utils/metricsEngine.js` → `calculateEAR()`

- **Gaze Deviation (30% weight)**
  - Measures distance of gaze from screen center
  - Thresholds: <200px (focused), 200-400px (moderate), >400px (distracted)
  - Location: `src/utils/metricsEngine.js` → `process()`

- **Head Pose (30% weight)**
  - Calculates yaw and pitch from facial transformation matrix
  - Thresholds: Yaw <15°, Pitch <10° for optimal attention
  - Location: `src/utils/metricsEngine.js` → `calculateHeadPose()`

#### 2. **Stress Level** (0-100%)
Combines multiple physiological indicators:

- **Blink Rate**: Normal = 17 blinks/min, High stress >25 blinks/min
- **Pupil Dilation Variance**: High variance indicates stress
- **Heart Rate**: Elevated HR (>85 bpm) suggests stress
- Location: `src/utils/metricsEngine.js` → `calculateStressLevel()`

#### 3. **Tiredness Score** (0-100%)
Detects fatigue through:

- **Blink Patterns**: Sequences of 3+ blinks within 2 seconds
- **Long Blinks**: Eye closures >500ms
- **Low EAR**: Sustained EAR <0.18
- Location: `src/utils/metricsEngine.js` → `calculateTiredness()`

#### 4. **Heart Rate** (BPM)
Estimated using **remote photoplethysmography (rPPG)**:

- Analyzes subtle color changes in facial skin
- Samples forehead region (landmarks 10, 338, 297, 67)
- Uses green channel for blood volume pulse detection
- Location: `src/utils/metricsEngine.js` → `estimateHeartRate()`

#### 5. **Pupil Dilation** (mm)
- Calculates pupil diameter from iris landmarks
- Tracks both left and right pupils independently
- Normalized to millimeters using facial proportions
- Location: `src/utils/metricsEngine.js` → `calculatePupilDilation()`

#### 6. **Gaze Tracking**
- **Raw Gaze**: Estimated from iris position relative to eye corners
- **Calibrated Gaze**: 9-point calibration maps raw gaze to screen coordinates
- **Paragraph Detection**: Maps gaze to specific paragraphs using `document.elementFromPoint()`
- Location: `src/pages/Reader.jsx` → `getContentIndex()`

### Update Frequencies

- **Face Detection**: 15 fps (every 66ms)
- **Paragraph Tracking**: 2 Hz (every 500ms)
- **Metrics History**: 1 Hz (every 1000ms)

### Configuration

All thresholds and constants are centralized in `/src/config/biometrics.js`:

```javascript
import { CONFIG } from './config/biometrics';

// Access thresholds
const earThreshold = CONFIG.ATTENTION.EAR_THRESHOLD;
const blinkRate = CONFIG.STRESS.NORMAL_BLINK_RATE;
```

**Key Configuration Sections:**
- `ATTENTION`: EAR thresholds, gaze deviation, head pose limits
- `STRESS`: Blink rate, pupil variance, heart rate thresholds
- `TIREDNESS`: Blink sequences, long blink duration, EAR thresholds
- `CALIBRATION`: 9-point grid, samples per dot, extrapolation factor
- `PARAGRAPH`: Border styling, colors, transition duration
- `MEDIAPIPE`: Model paths, confidence thresholds, GPU delegation

### MediaPipe Models

- **Face Detector**: BlazeFace short-range model
  - Path: `https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/`
  - Min confidence: 0.5

- **Face Landmarker**: 478-point facial mesh
  - Path: `https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/`
  - Outputs: Landmarks, blendshapes, transformation matrices
  - Min detection confidence: 0.5

### Code Locations

| Feature | File | Key Functions |
|---------|------|---------------|
| Metrics Engine | `src/utils/metricsEngine.js` | `process()`, `calculateEAR()`, `estimateHeartRate()` |
| Gaze Calibration | `src/pages/Reader.jsx` | `startCalibration()`, `recordCalibrationPoint()` |
| Paragraph Tracking | `src/pages/Reader.jsx` | `getContentIndex()`, `updateCurrentParagraph()` |
| Paragraph Highlighting | `src/components/ReadingContent.jsx` | `updateHighlight()` |
| Configuration | `src/config/biometrics.js` | All thresholds and constants |


## 🧠 Natural Language Processing (NLP)

Immersion includes a powerful, client-side NLP engine that analyzes the text you read in real-time. This feature runs entirely in the browser using **Transformers.js**.

### Features

- **Sentiment Analysis**: Detects if a paragraph is Positive or Negative.
- **Emotion Detection**: Classifies the dominant emotion (Joy, Sadness, Anger, Fear, Love, Surprise).
- **Topic Classification**: Identifies key themes (e.g., Philosophy, Nature, Technology).
- **Named Entity Recognition (NER)**: Extracts names of people mentioned in the text.
- **Complexity Analysis**: Calculates linguistic complexity and reading level (Flesch-Kincaid approximation).
- **Cognitive Load**: Estimates the mental effort required to process the text.
- **Reading Time**: Estimates reading time based on average reading speed (200 wpm).

### Models Used

All models are loaded from Hugging Face via `@xenova/transformers` and run locally:

- **Sentiment**: `Xenova/distilbert-base-uncased-finetuned-sst-2-english`
- **Zero-Shot Classification (Topics/Emotions)**: `Xenova/mobilebert-uncased-mnli`
- **NER**: `Xenova/bert-base-NER`

### Code Locations

| Feature | File | Key Functions |
|---------|------|---------------|
| NLP Service | `src/features/nlp/nlpService.js` | `analyzeParagraph()`, `loadModels()` |
| React Hook | `src/features/nlp/hooks/useNLP.js` | `useNLP()` (handles lazy loading) |
| UI Component | `src/features/nlp/components/MarginNote.jsx` | Displays margin notes and overlay |


## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Computer Vision**: MediaPipe Face Landmarker
- **State Management**: React Hooks
- **Routing**: React Router

## 📦 Deployment

### Docker

To build and run the application using Docker:

1. **Build the image:**
   ```bash
   docker build -t immersion-app .
   ```

2. **Run the container:**
   ```bash
   docker run -p 8080:80 immersion-app
   ```
   Access the app at `http://localhost:8080`.

### Docker Compose

For easier management, use Docker Compose:

```bash
docker-compose up -d --build
```

### Kubernetes

Deploy to a Kubernetes cluster using the provided manifests:

1. **Apply the deployment and service:**
   ```bash
   kubectl apply -f k8s/deployment.yaml
   kubectl apply -f k8s/service.yaml
   ```

2. **Access the service:**
   If using Minikube:
   ```bash
   minikube service immersion-app-service
   ```
   Otherwise, check the external IP of the LoadBalancer service.

## 💻 Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

## 🔒 Privacy Note

All biometric processing is done **locally** in your browser using MediaPipe. No video data is sent to any server.

## 📄 License

MIT
