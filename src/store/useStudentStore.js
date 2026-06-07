import { create } from 'zustand';
import {
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  recordPayment,
  getStudentsByGrade,
} from '../services/storage/studentService';

const useStudentStore = create((set, get) => ({
  students:  [],
  loading:   false,
  error:     null,

  // ─── Load ─────────────────────────────────────────────────────────────────

  loadStudents: async () => {
    set({ loading: true, error: null });
    try {
      const students = await getAllStudents();
      set({ students, loading: false });
    } catch (e) {
      set({ error: e.message, loading: false });
    }
  },

  // ─── Derived Selectors ────────────────────────────────────────────────────

  /** Returns all students in a given grade (active only by default). */
  studentsByGrade: (grade, includeInactive = false) => {
    return get().students.filter((s) => {
      if (!includeInactive && s.status !== 'active') return false;
      return Number(s.academic?.grade) === Number(grade);
    });
  },

  /** Returns the count of active students per grade (object keyed by grade number). */
  countByGrade: () => {
    const counts = {};
    for (const s of get().students) {
      if (s.status !== 'active') continue; // Only count active students
      const g = s.academic?.grade;
      counts[g] = (counts[g] || 0) + 1;
    }
    return counts;
  },

  // ─── Mutations ────────────────────────────────────────────────────────────

  addStudent: async (data) => {
    set({ loading: true });
    const newStudent = await addStudent(data);
    set((state) => ({ students: [...state.students, newStudent], loading: false }));
    return newStudent;
  },

  updateStudent: async (id, fields) => {
    const updated = await updateStudent(id, fields);
    if (!updated) return;
    set((state) => ({
      students: state.students.map((s) => (s.id === id ? updated : s)),
    }));
    return updated;
  },

  deleteStudent: async (id) => {
    const ok = await deleteStudent(id);
    if (!ok) return false;
    set((state) => ({
      students: state.students.filter((s) => s.id !== id),
    }));
    return true;
  },

  recordPayment: async (studentId, paymentEntry) => {
    const updated = await recordPayment(studentId, paymentEntry);
    if (!updated) return;
    set((state) => ({
      students: state.students.map((s) => (s.id === studentId ? updated : s)),
    }));
    return updated;
  },
}));

export default useStudentStore;
