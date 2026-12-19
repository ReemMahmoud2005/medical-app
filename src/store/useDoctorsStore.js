import { create } from "zustand";
import { getDoctors } from "../api/doctors";
import { getSpecialties } from "../api/specialties";

/**
 * Zustand store للدكاترة والتخصصات.
 * أي صفحة تحتاج الدكاترة تستخدم: const { doctors } = useDoctorsStore();
 */
const useDoctorsStore = create((set, get) => ({
  doctors: [],
  specialties: [],
  loading: false,
  loaded: false,
  error: null,

  /** بيجيب الدكاترة والتخصصات من الـ API (مرة واحدة، إلا لو force) */
  fetchDirectory: async ({ force = false } = {}) => {
    if (get().loaded && !force) return;
    set({ loading: true, error: null });
    try {
      const [doctors, specialties] = await Promise.all([
        getDoctors(),
        getSpecialties(),
      ]);
      set({ doctors, specialties, loaded: true, loading: false });
    } catch (err) {
      set({ error: err.userMessage || err.message, loading: false });
    }
  },
}));

export default useDoctorsStore;
