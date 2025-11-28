# Subliminal Behaviors

This document outlines the implemented behaviors of the dynamic eye interface, their trigger conditions, and visual effects.

| Behavior | Trigger Condition | Visual Effect | Parameters / Details |
| :--- | :--- | :--- | :--- |
| **Neutral / Tracking** | Default state when a face is detected. | Eye follows the user's estimated gaze position on the screen. | `gazeX`, `gazeY` derived from face landmarks (iris position). |
| **Bored (Wandering)** | No face detected for > 1 second. | Eye wanders randomly around the screen, changing target every 2 seconds. | Automatically triggers when user is not visible. Resets immediately upon face detection. |
| **Blinking** | User blinks (detected via face landmarks). | Eye closes and reopens, mirroring the user's blink. | Triggered when `blinkScore` > 0.5. |
| **Happy** | `happy` emotion detected with > 60% confidence for > 500ms. | Squinted "smiling" eyes. | Upper eyelid: 0.6, Lower eyelid: 0.85. |
| **Sad** | `sad` emotion detected with > 60% confidence for > 500ms. | Droopy, heavy eyelids. | Upper eyelid: 0.15, Lower eyelid: 0.45. |
| **Angry** | `angry` emotion detected with > 60% confidence for > 500ms. | Narrow, intense glare. | Upper eyelid: 0.25, Lower eyelid: 0.7. |
| **Surprised** | `surprised` emotion detected with > 60% confidence for > 500ms. | Wide open eyes. | Upper eyelid: 1.0, Lower eyelid: 0.15. |
| **Thinking** | Manual trigger (via debug menu). | Enlarged pupils to simulate cognitive load. | Pupil scale: 1.4. |
| **Focused** | Manual trigger (via debug menu). | Shrunken pupils to simulate intense focus. | Pupil scale: 0.6. |
| **Calibration** | User clicks the "Calibrate" button. | A 9-point calibration sequence appears. User must look at red dots. | Improves gaze tracking accuracy by mapping raw gaze to screen coordinates. |
