# Multi-Person Spatial Tracking & Dynamic Eye Spawning

## Overview
Subliminal Eye supports simultaneous multi-user spatial tracking, dynamic eye instance spawning, zero-overlap stage arrangement, relative depth hierarchy, and parallax-invariant vertical gaze tracking.

---

## Key Capabilities

### 1. Multi-Face Identity & Tracking (`MultiFaceTracker.js`)
- **Global Distance-Sorted Bipartite Matching**: Matches faces across frames using distance-sorted pairwise optimization to eliminate order-dependent identity hijacking.
- **3D Geometric Face Fingerprinting**: Extracts a 5D scale- and pose-invariant landmark proportion vector (`computeFaceSignature`) for real-time zero-overhead person identification.
- **Ghost Track Memory (60s Retention)**: When a user steps out of frame, their profile (ID, color palette, facial signature, and spatial position) is cached for 60 seconds. When they return, their identity and palette are restored immediately.
- **Palette Lease Pool**: Manages chromatic allocations (`Violet`, `Magenta`, `Mint`, `Amber`) using active track leasing to guarantee zero color collisions.
- **Presence Hysteresis (2.5s Buffer)**: Requires a new person to be stably detected in frame for 2.5 seconds before spawning an eye avatar, filtering out fleeting passersby.
- **Departure Grace Period (2.0s Buffer)**: When a person turns away or leaves frame, their eye avatar holds position and softly fades out over 2.0s before archiving to ghost memory.
- **Audience Change Event Dispatcher**: Emits `spawned`, `despawned`, `reidentified`, and `main_changed` events via `onPersonChange`.
- **Dynamic Performance Limiter**: Monitored compute latency dynamically caps active tracking faces (down to 2 or 1 face) if browser frame compute times exceed 30ms / 45ms, preserving 60fps UI responsiveness.

### 2. Zero-Overlap Discrete Stage Staging
Instead of mirrors directly mapping raw micro-movements, the audience layout is mapped to calm, discrete stage slots:
- **1 person**: Center stage (`50%`).
- **2 people**: Left (`24%`) and Right (`76%`), providing a 52% screen width separation.
- **3 people**: Left (`18%`), Center (`50%`), and Right (`82%`).
- **4 people**: Balanced distribution (`14%`, `38%`, `62%`, `86%`).
- **Soft Collision Clearance**: Spring repulsion vectors apply subtle clearance to stage slot coordinates preventing overlap during crowd transitions.

### 3. Foreground / Background Z-Index Depth Hierarchy
- **Relative Closest-User Baseline**: The user closest to the camera sets the $1.0\times$ scale baseline. Background users are scaled relative to their distance ($0.75\times - 0.90\times$).
- **Depth Stacking**: Closest user is assigned `zIndex: 50` and an elevated palette glow drop-shadow. Background users receive lower Z-indices (`50 - depthRank * 10`) and subtle atmospheric opacity reduction.
- **Swap Transitions**: If users cross or swap depth (foreground $\leftrightarrow$ background), all scales, coordinates, and shadows interpolate with an ultra-slow, serene $2.5\text{s}$ cubic-bezier curve (`cubic-bezier(0.25, 1, 0.35, 1)`).

### 4. Distinct Color Palettes (Palette Lease Pool)
Each spawned person is assigned a distinct visual palette leased from the pool:
- **Palette 1 (Violet)**: Iris `#7c3aed`, stops `['#a855f7', '#7c3aed', '#6366f1']`, glow `rgba(168, 85, 247, 0.6)`
- **Palette 2 (Magenta)**: Iris `#E70084`, stops `['#fb7185', '#E70084', '#e11d48']`, glow `rgba(231, 0, 132, 0.6)`
- **Palette 3 (Mint)**: Iris `#09FF88`, stops `['#34d399', '#09FF88', '#059669']`, glow `rgba(9, 255, 136, 0.6)`
- **Palette 4 (Amber)**: Iris `#f59e0b`, stops `['#fbbf24', '#f59e0b', '#d97706']`, glow `rgba(245, 158, 11, 0.6)`

### 5. Parallax-Invariant Vertical Gaze Tracking
- **Eye-Socket Relative Normalization**: Rather than calculating gaze from absolute camera frame coordinates (which shift when a laptop screen is tilted), gaze is calculated relative to the eye socket center:
  $$Y_{\text{socket}} = \frac{y_{\text{upperEyelid}} + y_{\text{lowerEyelid}}}{2}$$
  $$\Delta Y = \frac{y_{\text{iris}} - Y_{\text{socket}}}{\text{eyeWidth}}$$
- Laptop lid angle changes shift the socket and iris simultaneously, fully eliminating vertical gaze parallax error.

---

## Component Architecture

```mermaid
graph TD
    A[useVisionPipeline / MediaPipe] -->|faceLandmarks, blendshapes| B[MultiFaceTracker]
    B -->|trackedPeople, isReidentified| C[MultiSubliminalCanvas]
    B -->|mainPerson / depthRank| D[SubliminalEye]
    B -->|onPersonChange| G[Audience Callbacks]
    B <-->|restore & lease| H[Ghost Memory & Palette Pool]
    D -->|slotX, slotY, scale| E[PerceptionCaption]
    C -->|instance 1..N| F[DynamicEyeLogo]
```
