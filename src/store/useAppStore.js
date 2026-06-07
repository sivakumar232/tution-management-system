import { create } from 'zustand';
import { currentMonth } from '../utils/dateUtils';

const useAppStore = create((set) => ({
  // Currently selected month (for fee screen, reports, etc.)
  selectedMonth: currentMonth(),

  setSelectedMonth: (month) => set({ selectedMonth: month }),
}));

export default useAppStore;
