import client from "./client";

/** params مثال: { patientId: 101 } أو { doctorId: 1 } */
export const getAppointments = async (params = {}) =>
  (await client.get("/appointments", { params })).data;

export const getAppointment = async (id) =>
  (await client.get(`/appointments/${id}`)).data;

/* Create */
export const createAppointment = async (data) =>
  (await client.post("/appointments", data)).data;

/* Update / Reschedule / Cancel */
export const updateAppointment = async (id, data) =>
  (await client.patch(`/appointments/${id}`, data)).data;

/* Delete */
export const deleteAppointment = async (id) => {
  await client.delete(`/appointments/${id}`);
  return id;
};
