import { describe, it, expect, beforeEach } from 'vitest';
import { useArenaStore } from './arena';

describe('ArenaStore', () => {
  beforeEach(() => {
    // Reset store before each test
    useArenaStore.setState({
      entries: [],
      nextId: 1,
      revealed: false,
      blindQueue: [],
      blindIdx: 0,
    });
  });

  describe('addEntry', () => {
    it('should add entry with auto-generated id and blindId', () => {
      const { addEntry } = useArenaStore.getState();

      addEntry({
        dim: 'code_algo',
        diff: 'bronze',
        questionName: '两数之和',
        model: 'GPT-4o',
        answer: 'test answer',
        timestamp: '2024-01-01',
      });

      const { entries, nextId } = useArenaStore.getState();
      expect(entries).toHaveLength(1);
      expect(entries[0].id).toBe(1);
      expect(entries[0].blindId).toBe('#001');
      expect(nextId).toBe(2);
    });

    it('should increment id for each entry', () => {
      const { addEntry } = useArenaStore.getState();

      addEntry({ dim: 'a', diff: 'b', questionName: 'c', model: 'm1', answer: 'a1', timestamp: '' });
      addEntry({ dim: 'a', diff: 'b', questionName: 'c', model: 'm2', answer: 'a2', timestamp: '' });

      const { entries } = useArenaStore.getState();
      expect(entries[0].id).toBe(1);
      expect(entries[0].blindId).toBe('#001');
      expect(entries[1].id).toBe(2);
      expect(entries[1].blindId).toBe('#002');
    });
  });

  describe('deleteEntry', () => {
    it('should delete entry by id', () => {
      const { addEntry, deleteEntry } = useArenaStore.getState();

      addEntry({ dim: 'a', diff: 'b', questionName: 'c', model: 'm1', answer: 'a1', timestamp: '' });
      addEntry({ dim: 'a', diff: 'b', questionName: 'c', model: 'm2', answer: 'a2', timestamp: '' });

      deleteEntry(1);

      const { entries } = useArenaStore.getState();
      expect(entries).toHaveLength(1);
      expect(entries[0].model).toBe('m2');
    });
  });

  describe('updateScore', () => {
    it('should update score for entry', () => {
      const { addEntry, updateScore } = useArenaStore.getState();

      addEntry({ dim: 'a', diff: 'b', questionName: 'c', model: 'm1', answer: 'a1', timestamp: '' });

      updateScore(1, {
        total_score: 85,
        max_score: 100,
        breakdown: { correct: true },
        comment: 'good',
      });

      const { entries } = useArenaStore.getState();
      expect(entries[0].score?.total_score).toBe(85);
      expect(entries[0].score?.comment).toBe('good');
    });
  });

  describe('reveal', () => {
    it('should set revealed to true', () => {
      const { reveal } = useArenaStore.getState();

      expect(useArenaStore.getState().revealed).toBe(false);
      reveal();
      expect(useArenaStore.getState().revealed).toBe(true);
    });
  });

  describe('importData', () => {
    it('should import entries', () => {
      const { importData } = useArenaStore.getState();

      importData({
        version: 1,
        entries: [
          { id: 1, blindId: '#001', dim: 'a', diff: 'b', questionName: 'c', model: 'm1', answer: 'a1', timestamp: '' },
        ],
        nextId: 2,
        revealed: true,
      });

      const { entries, nextId, revealed } = useArenaStore.getState();
      expect(entries).toHaveLength(1);
      expect(nextId).toBe(2);
      expect(revealed).toBe(true);
    });
  });

  describe('exportData', () => {
    it('should export current state', () => {
      const { addEntry, exportData } = useArenaStore.getState();

      addEntry({ dim: 'a', diff: 'b', questionName: 'c', model: 'm1', answer: 'a1', timestamp: '' });

      const exported = exportData();
      expect(exported.version).toBe(1);
      expect(exported.entries).toHaveLength(1);
      expect(exported.exportedAt).toBeDefined();
    });
  });

  describe('blindQueue', () => {
    it('should manage blind queue', () => {
      const { setBlindQueue, nextBlind, resetBlind, addEntry } = useArenaStore.getState();

      addEntry({ dim: 'a', diff: 'b', questionName: 'c', model: 'm1', answer: 'a1', timestamp: '' });
      addEntry({ dim: 'a', diff: 'b', questionName: 'c', model: 'm2', answer: 'a2', timestamp: '' });

      const entries = useArenaStore.getState().entries;
      setBlindQueue(entries);

      expect(useArenaStore.getState().blindQueue).toHaveLength(2);
      expect(useArenaStore.getState().blindIdx).toBe(0);

      nextBlind();
      expect(useArenaStore.getState().blindIdx).toBe(1);

      // Should not go past end
      nextBlind();
      expect(useArenaStore.getState().blindIdx).toBe(1);

      resetBlind();
      expect(useArenaStore.getState().blindQueue).toHaveLength(0);
      expect(useArenaStore.getState().blindIdx).toBe(0);
    });
  });
});
