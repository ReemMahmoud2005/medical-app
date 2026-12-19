import client from "./client";

export const getSpecialties = async () => (await client.get("/specialties")).data;
