import client from "./client";

export const getPatients = async (params = {}) =>
  (await client.get("/patients", { params })).data;

export const getPatient = async (id) => (await client.get(`/patients/${id}`)).data;

export const createPatient = async (data) => (await client.post("/patients", data)).data;

export const updatePatient = async (id, data) =>
  (await client.patch(`/patients/${id}`, data)).data;
