import {
  calcAmountDue,
  calcStatus,
  calcMonthlyTotals,
  calcStudentAllTimeTotals,
} from '../../src/utils/feeCalculator';

describe('feeCalculator', () => {
  // ── calcAmountDue ──────────────────────────────────────────────────────────
  describe('calcAmountDue', () => {
    it('returns monthly amount', () => {
      expect(calcAmountDue(1500)).toBe(1500);
    });

    it('returns 0 for 0 monthly amount', () => {
      expect(calcAmountDue(0)).toBe(0);
    });

    it('never returns a negative value', () => {
      expect(calcAmountDue(500, 1000)).toBe(0);
    });

    it('handles a 0 monthly amount', () => {
      expect(calcAmountDue(0, 0)).toBe(0);
    });
  });

  // ── calcStatus ─────────────────────────────────────────────────────────────
  describe('calcStatus', () => {
    it('returns "pending" when nothing has been paid', () => {
      expect(calcStatus(1500, 0)).toBe('pending');
    });

    it('returns "paid" when full amount is paid', () => {
      expect(calcStatus(1500, 1500)).toBe('paid');
    });

    it('returns "paid" when over-paid', () => {
      expect(calcStatus(1500, 2000)).toBe('paid');
    });

    it('returns "partial" when partial amount paid', () => {
      expect(calcStatus(1500, 750)).toBe('partial');
    });
  });

  // ── calcMonthlyTotals ──────────────────────────────────────────────────────
  describe('calcMonthlyTotals', () => {
    const students = [
      {
        status: 'active',
        fees: {
          monthlyAmount: 1500,
          paymentHistory: [{ month: '2025-06', amountPaid: 1500, status: 'paid' }],
        },
      },
      {
        status: 'active',
        fees: {
          monthlyAmount: 1000,
          paymentHistory: [],
        },
      },
      {
        status: 'inactive',
        fees: { monthlyAmount: 2000, paymentHistory: [] },
      },
    ];

    it('sums payable only for active students', () => {
      const { totalPayable } = calcMonthlyTotals(students, '2025-06');
      expect(totalPayable).toBe(2500); // 1500 + 1000
    });

    it('sums only payments for the selected month', () => {
      const { totalPaid } = calcMonthlyTotals(students, '2025-06');
      expect(totalPaid).toBe(1500);
    });

    it('calculates correct pending amount', () => {
      const { totalPending } = calcMonthlyTotals(students, '2025-06');
      expect(totalPending).toBe(1000);
    });

    it('returns all zeros when no students', () => {
      const r = calcMonthlyTotals([], '2025-06');
      expect(r).toEqual({ totalPayable: 0, totalPaid: 0, totalPending: 0 });
    });
  });
});
