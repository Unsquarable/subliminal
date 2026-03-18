/**
 * This file contains the Protocol Buffers schema as a string.
 * This ensures it works seamlessly with Vite without needing a custom .proto loader.
 */
export const PROTO_SCHEMA = `
syntax = "proto3";

// Defines the data structure for a single captured frame of features.
message FrameFeature {
  int32 t = 1;                     // Timestamp in milliseconds relative to the start
  repeated float landmarks = 2 [packed=true];  // Flat array of 478 x 3 (x,y,z) = 1434 floats
  repeated float blendshapes = 3 [packed=true]; // Flat array of 52 blendshape scores
  repeated float pose = 4 [packed=true];        // Array of 6 floats: pitch, yaw, roll, vPitch, vYaw, vRoll
}

// Defines a single annotated, trimmed gesture recording section.
message Recording {
  string id = 1;                   // Unique identifier
  string label = 2;                // Annotated semantic label (e.g., 'nod', 'shake')
  int64 created_at = 3;            // Unix timestamp of creation
  int32 duration_ms = 4;           // Total duration of the trimmed segment in milliseconds
  int32 frame_count = 5;           // Number of frames included in this recording
  int32 fps = 6;                   // Captured frames per second
  repeated FrameFeature frames = 7; // The sequence of feature frames
}
`;
