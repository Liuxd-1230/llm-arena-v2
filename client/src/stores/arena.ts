import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { Entry, ScoreResult, ArenaExport } from '@shared/types';

interface ArenaState {
  entries: Entry[];
  nextId: number;
  revealed: boolean;
  blindQueue: Entry[];
  blindIdx: number;
}

interface ArenaActions {
  addEntry: (entry: Omit<Entry, 'id' | 'blindId'>) => void;
  deleteEntry: (id: number) => void;
  updateScore: (id: number, score: ScoreResult) => void;
  reveal: () => void;
  importData: (data: ArenaExport) => void;
  exportData: () => ArenaExport;
  setBlindQueue: (entries: Entry[]) => void;
  nextBlind: () => void;
  resetBlind: () => void;
}

export const useArenaStore = create<ArenaState & ArenaActions>()(
  immer((set, get) => ({
    entries: [],
    nextId: 1,
    revealed: false,
    blindQueue: [],
    blindIdx: 0,

    addEntry: (entry) =>
      set((state) => {
        const id = state.nextId++;
        const blindId = `#${String(id).padStart(3, '0')}`;
        state.entries.push({ ...entry, id, blindId });
      }),

    deleteEntry: (id) =>
      set((state) => {
        state.entries = state.entries.filter((e) => e.id !== id);
      }),

    updateScore: (id, score) =>
      set((state) => {
        const entry = state.entries.find((e) => e.id === id);
        if (entry) entry.score = score;
      }),

    reveal: () =>
      set((state) => {
        state.revealed = true;
      }),

    importData: (data) =>
      set((state) => {
        state.entries = data.entries;
        state.nextId = data.nextId;
        state.revealed = data.revealed;
      }),

    exportData: () => {
      const { entries, nextId, revealed } = get();
      return {
        version: 1,
        entries,
        nextId,
        revealed,
        exportedAt: new Date().toISOString(),
      };
    },

    setBlindQueue: (entries) =>
      set((state) => {
        state.blindQueue = entries;
        state.blindIdx = 0;
      }),

    nextBlind: () =>
      set((state) => {
        if (state.blindIdx < state.blindQueue.length - 1) {
          state.blindIdx++;
        }
      }),

    resetBlind: () =>
      set((state) => {
        state.blindQueue = [];
        state.blindIdx = 0;
      }),
  }))
);
