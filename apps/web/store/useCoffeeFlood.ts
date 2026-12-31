import { create } from "zustand";

interface CoffeeFloodState {
  /** Where the coffee pours from, in viewport pixels. Null when dry. */
  source: { x: number; y: number } | null;
  draining: boolean;
  pour: (source: { x: number; y: number }) => void;
  drain: () => void;
  clear: () => void;
}

/**
 * The coffee that covers the screen between the admission form and its success
 * page (modules/admission/CoffeeFlood.tsx).
 */
export const useCoffeeFlood = create<CoffeeFloodState>((set) => ({
  source: null,
  draining: false,
  pour: (source) => set({ source, draining: false }),
  drain: () => set((s) => (s.source ? { draining: true } : s)),
  clear: () => set({ source: null, draining: false }),
}));
