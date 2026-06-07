import { create } from 'zustand';
import {
  getAllSchools,
  addSchool,
  updateSchool,
  deleteSchool,
} from '../services/storage/schoolService';

const useSchoolStore = create((set, get) => ({
  schools:  [],
  loading:  false,
  error:    null,

  loadSchools: async () => {
    set({ loading: true, error: null });
    try {
      const schools = await getAllSchools();
      set({ schools, loading: false });
    } catch (e) {
      set({ error: e.message, loading: false });
    }
  },

  addSchool: async (name) => {
    set({ loading: true });
    const newSchool = await addSchool(name);
    set((state) => ({ schools: [...state.schools, newSchool], loading: false }));
    return newSchool;
  },

  updateSchool: async (id, name) => {
    const updated = await updateSchool(id, name);
    if (!updated) return;
    set((state) => ({
      schools: state.schools.map((s) => (s.id === id ? updated : s)),
    }));
    return updated;
  },

  deleteSchool: async (id) => {
    const ok = await deleteSchool(id);
    if (!ok) return false;
    set((state) => ({
      schools: state.schools.filter((s) => s.id !== id),
    }));
    return true;
  },
}));

export default useSchoolStore;
