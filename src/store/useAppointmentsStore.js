import { create } from "zustand";
import {
  getAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from "../api/appointments";

const useAppointmentsStore = create((set) => ({
  appointments: [],
  loading: false,
  error: null,

  /** params مثال: { patientId: 101 } أو { doctorId: 1 } */
  fetchAppointments: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const appointments = await getAppointments(params);
      set({ appointments, loading: false });
    } catch (err) {
      set({ error: err.userMessage || err.message, loading: false });
    }
  },

  addAppointment: async (data) => {
    const created = await createAppointment(data);
    set((state) => ({ appointments: [...state.appointments, created] }));
    return created;
  },

  editAppointment: async (id, changes) => {
    const updated = await updateAppointment(id, changes);
    set((state) => ({
      appointments: state.appointments.map((a) => (a.id === id ? updated : a)),
    }));
    return updated;
  },

  removeAppointment: async (id) => {
    await deleteAppointment(id);
    set((state) => ({
      appointments: state.appointments.filter((a) => a.id !== id),
    }));
  },
}));

export default useAppointmentsStore;