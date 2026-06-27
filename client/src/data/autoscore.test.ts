import { describe, it, expect } from 'vitest';
import { autoScore, hasAutoScore } from './autoscore';

describe('autoscore', () => {
  describe('hasAutoScore', () => {
    it('should return true for auto-scored questions', () => {
      expect(hasAutoScore('两数之和')).toBe(true);
      expect(hasAutoScore('LRU缓存')).toBe(true);
      expect(hasAutoScore('strawberry有几个r')).toBe(true);
    });

    it('should return false for non-auto-scored questions', () => {
      expect(hasAutoScore('光的波粒二象性')).toBe(false);
      expect(hasAutoScore('易混成语辨析')).toBe(false);
    });
  });

  describe('autoScore', () => {
    it('should score 两数之和 correctly', () => {
      const answer = '使用哈希表，遍历数组，对每个元素检查target-nums[i]是否在哈希表中。时间O(n)，空间O(n)。def twoSum(nums, target): return []';
      const result = autoScore(answer, '两数之和');

      expect(result).not.toBeNull();
      expect(result!.total_score).toBeGreaterThan(0);
      expect(result!.total_score).toBeLessThanOrEqual(60);
      expect(result!.auto).toBe(true);
    });

    it('should score strawberry有几个r correctly', () => {
      const result = autoScore('3', 'strawberry有几个r');

      expect(result).not.toBeNull();
      expect(result!.total_score).toBe(100);
    });

    it('should score 9.9 vs 9.11 correctly', () => {
      const result = autoScore('9.9', '9.9 vs 9.11');

      expect(result).not.toBeNull();
      expect(result!.total_score).toBe(100);
    });

    it('should return null for unknown questions', () => {
      const result = autoScore('test', 'unknown question');
      expect(result).toBeNull();
    });

    it('should handle empty answer', () => {
      const result = autoScore('', 'strawberry有几个r');
      expect(result).not.toBeNull();
      expect(result!.total_score).toBe(0);
    });
  });
});
