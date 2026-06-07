import {
  currentMonth,
  formatMonth,
  monthsBetween,
  isMonthInPast,
  formatDate,
} from '../../src/utils/dateUtils';

describe('dateUtils', () => {
  describe('currentMonth', () => {
    it('returns a string in YYYY-MM format', () => {
      expect(currentMonth()).toMatch(/^\d{4}-\d{2}$/);
    });
  });

  describe('formatMonth', () => {
    it('formats 2025-06 correctly', () => {
      expect(formatMonth('2025-06')).toMatch(/June 2025/i);
    });
    it('returns empty string for null', () => {
      expect(formatMonth(null)).toBe('');
    });
  });

  describe('monthsBetween', () => {
    it('returns array with both endpoints', () => {
      const result = monthsBetween('2025-04', '2025-06');
      expect(result).toContain('2025-04');
      expect(result).toContain('2025-06');
    });

    it('returns correct length', () => {
      expect(monthsBetween('2025-04', '2025-06').length).toBe(3);
    });

    it('wraps across year boundary', () => {
      const result = monthsBetween('2024-11', '2025-01');
      expect(result).toEqual(['2024-11', '2024-12', '2025-01']);
    });

    it('returns single item for same start and end', () => {
      expect(monthsBetween('2025-06', '2025-06')).toEqual(['2025-06']);
    });
  });

  describe('isMonthInPast', () => {
    it('returns true for a month clearly in the past', () => {
      expect(isMonthInPast('2020-01')).toBe(true);
    });
    it('returns false for the current month', () => {
      expect(isMonthInPast(currentMonth())).toBe(false);
    });
  });

  describe('formatDate', () => {
    it('returns a non-empty string for a valid date', () => {
      expect(formatDate('2025-06-07')).toBeTruthy();
    });
    it('returns "—" for null', () => {
      expect(formatDate(null)).toBe('—');
    });
  });
});
