import { create } from 'zustand';

/**
 * Simplified book store based on babel-catalogue's bookStore
 * @see https://github.com/modellingDH/babel-catalogue
 */
export const useBookStore = create((set, get) => ({
  // Book state
  isOpen: false,
  currentPage: 0,
  totalPages: 50,
  frontHinge: 0,
  backHinge: 0,
  
  // Visual state
  particleIntensity: 0.3,
  glowIntensity: 0.2,
  emotion: null,
  
  // Actions
  openBook: () => {
    set({ isOpen: true, frontHinge: Math.PI / 2.5, backHinge: Math.PI / 2.5 });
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

