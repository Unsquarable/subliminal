#!/usr/bin/env node

/**
 * Postinstall script to copy MediaPipe files from node_modules to public folder
 */

import { existsSync, mkdirSync, cpSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const sourceDir = join(__dirname, 'node_modules/subliminal-eye/dist/mediapipe');
const destDir = join(__dirname, 'public/mediapipe');

if (existsSync(sourceDir)) {
  console.log('📦 Copying MediaPipe files...');
  
  if (!existsSync(destDir)) {
    mkdirSync(destDir, { recursive: true });
  }
  
  cpSync(sourceDir, destDir, { recursive: true });
  console.log('✅ MediaPipe files copied to public/mediapipe');
} else {
  console.warn('⚠️  MediaPipe files not found in node_modules/subliminal-eye/dist/mediapipe');
  console.warn('   Make sure subliminal-eye is installed and built');
}

