import client from "./client";

/** params مثال: { specialtyId: 2, q: "reem" }  (q = بحث نصي في json-server) */
export const getDoctors = async (params = {}) =>
  (await client.get("/doctors", { params })).data;

export const getDoctor = async (id) => (await client.get(`/doctors/${id}`)).data;

export const updateDoctor = async (id, data) =>
  (await client.patch(`/doctors/${id}`, data)).data;

export const createDoctor = async (data) => (await client.post("/doctors", data)).data;
