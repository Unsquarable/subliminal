# Routing Setup

## Overview

The application now supports two routes:
- `/` - Legacy system (original MetricsEngine)
- `/new` - Modular system (new analyzer architecture)

## Navigation

A navigation bar at the top-left allows switching between the two systems. The active route is highlighted.

## Components

### Legacy Route (`/`)
- Uses `Subliminal` component
- Uses `useSubliminal` hook
- Uses original `MetricsEngine`

### New Route (`/new`)
- Uses `SubliminalRefactored` component
- Uses `useSubliminalRefactored` hook
- Uses modular analyzer system with RxJS orchestration
- Shows "MODULAR SYSTEM" indicator badge

## Testing

1. Start the dev server: `npm run dev`
2. Navigate to `http://localhost:5173/` for legacy system
3. Navigate to `http://localhost:5173/new` for modular system
4. Use the navigation buttons to switch between systems

## Differences

The modular system (`/new`) provides:
- Better separation of concerns
- More resilient error handling
- Easier to extend with new analyzers
- Declarative animation configuration
- RxJS-based event orchestration

Both systems should produce similar visual results, but the modular system is more maintainable and expandable.

