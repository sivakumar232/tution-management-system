/**
 * feeCalculator.js
 *
 * Pure functions for fee calculations.
 * No side effects — all functions take data in and return results out.
 * These are easily unit-testable.
 */

/**
 * Calculate the net amount due for a student in a given month.
 */
export const calcAmountDue = (monthlyAmount) =>
  Math.max(0, monthlyAmount);

/**
 * Determine the fee status from a payment entry.
 * Returns: 'paid' | 'partial' | 'pending'
 */
export const calcStatus = (amountDue, amountPaid = 0) => {
  if (amountPaid <= 0)             return 'pending';
  if (amountPaid >= amountDue)     return 'paid';
  return 'partial';
};

/**
 * Given a list of ALL students, compute aggregate fee totals for a given month.
 * Returns: { totalPayable, totalPaid, totalPending }
 */
export const calcMonthlyTotals = (students, month) => {
  let totalPayable = 0;
  let totalPaid    = 0;

  for (const student of students) {
    if (student.status !== 'active') continue;

    const due = calcAmountDue(student.fees?.monthlyAmount || 0);
    totalPayable += due;

    const entry = (student.fees?.paymentHistory || []).find(
      (p) => p.month === month,
    );
    totalPaid += entry?.amountPaid || 0;
  }

  return {
    totalPayable,
    totalPaid,
    totalPending: Math.max(0, totalPayable - totalPaid),
  };
};

/**
 * Given an array of payment history entries, calculate overall totals
 * for a single student across all months.
 */
export const calcStudentAllTimeTotals = (paymentHistory = []) => {
  let totalDue  = 0;
  let totalPaid = 0;

  for (const entry of paymentHistory) {
    totalDue  += entry.amountDue  || 0;
    totalPaid += entry.amountPaid || 0;
  }

  return { totalDue, totalPaid, totalPending: Math.max(0, totalDue - totalPaid) };
};
