import { create } from 'zustand';

/**
 * Simplified book store based on babel-catalogue's bookStore
 * @see https://github.com/modellingDH/babel-catalogue
 */
export const useBookStore = create((set, get) => ({
  // Book state (from babel-catalogue config)
  isOpen: false,
  currentPage: 15,
  totalPages: 30,
  frontHinge: 1.2566370614359172,
  backHinge: 1.2566370614359172,
  
  // Dimensions
  dimensions: {
    height: 2,
    width: 2,
    depth: 0.6
  },
  spineRotation: 0.5,
  tilt: 0.2,
  scale: 1,
  
  // Visual state
  pageOpacity: 0.15,
  pageColor: '#00ffcc',
  glowIntensity: 1.8,
  coverColor: '#2effd0',
  coverOpacity: 0.1,
  spineColor: '#ffffff',
  frontCoverText: '',
  backCoverText: '',
  coverTextColor: '#939393',
  particlesEnabled: false,
  particleIntensity: 1,
  emotion: null,
  
  // Actions
  openBook: () => {
    set({ isOpen: true });
  },
  
  closeBook: () => {
    set({ isOpen: false, frontHinge: 0, backHinge: 0 });
  },
  
  flipPage: (direction) => {
    const { currentPage, totalPages } = get();
    if (direction === 'forward' && currentPage < totalPages - 1) {
      set({ currentPage: currentPage + 1 });
    } else if (direction === 'backward' && currentPage > 0) {
      set({ currentPage: currentPage - 1 });
    }
  },
  
  flipPages: (count, direction) => {
    const { currentPage, totalPages } = get();
    let newPage = currentPage;
    if (direction === 'forward') {
      newPage = Math.min(currentPage + count, totalPages - 1);
    } else {
      newPage = Math.max(currentPage - count, 0);
    }
    set({ currentPage: newPage });
  },
  
  triggerEmotion: (emotion) => {
    set({ emotion });
    // Auto-clear after animation
    setTimeout(() => set({ emotion: null }), 500);
  },
  
  setParticleIntensity: (intensity) => set({ particleIntensity: intensity }),
  setGlowIntensity: (intensity) => set({ glowIntensity: intensity }),
}));

