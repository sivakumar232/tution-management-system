/**
 * dateUtils.js
 *
 * Helper functions for date and month operations.
 */

/**
 * Return the current month as a 'YYYY-MM' string.
 * Example: '2025-06'
 */
export const currentMonth = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
};

/**
 * Format a 'YYYY-MM' string to a human-readable label.
 * Example: '2025-06' → 'June 2025'
 */
export const formatMonth = (ym) => {
  if (!ym) return '';
  const [year, month] = ym.split('-');
  const date = new Date(Number(year), Number(month) - 1, 1);
  return date.toLocaleString('default', { month: 'long', year: 'numeric' });
};

/**
 * Return an array of 'YYYY-MM' strings between two dates (inclusive),
 * ordered from oldest to newest.
 * Example: monthsBetween('2025-04', '2025-06') → ['2025-04','2025-05','2025-06']
 */
export const monthsBetween = (startYM, endYM) => {
  const result = [];
  const [sy, sm] = startYM.split('-').map(Number);
  const [ey, em] = endYM.split('-').map(Number);

  let y = sy;
  let m = sm;
  while (y < ey || (y === ey && m <= em)) {
    result.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1;
    if (m > 12) { m = 1; y += 1; }
  }
  return result;
};

/**
 * Return true if `monthYM` is strictly before the current month.
 */
export const isMonthInPast = (monthYM) => monthYM < currentMonth();

/**
 * Format an ISO date string (or Date) for display.
 * Example: '2025-06-07' → '07 Jun 2025'
 */
export const formatDate = (isoString) => {
  if (!isoString) return '—';
  const d = new Date(isoString);
  return d.toLocaleDateString('en-IN', {
    day:   '2-digit',
    month: 'short',
    year:  'numeric',
  });
};

/**
 * Format an ISO timestamp for display with date and time.
 * Example: '2025-06-07T14:30:45.123Z' → '07 Jun 2025, 2:30 PM'
 */
export const formatDateTime = (isoString) => {
  if (!isoString) return '—';
  const d = new Date(isoString);
  const datePart = d.toLocaleDateString('en-IN', {
    day:   '2-digit',
    month: 'short',
    year:  'numeric',
  });
  const timePart = d.toLocaleTimeString('en-IN', {
    hour:   'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${datePart}, ${timePart}`;
};
