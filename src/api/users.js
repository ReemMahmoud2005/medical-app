import client from "./client";

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const COLLECTIONS = [
  { name: "doctors", role: "doctor" },
  { name: "patients", role: "patient" },
  { name: "admins", role: "admin" },
];

/** بيدوّر على الإيميل في الدكاترة والمرضى والأدمنز (من غير حساسية لحالة الحروف) */
export const findUserByEmail = async (email) => {
  const target = String(email).trim().toLowerCase();
  const results = await Promise.all(
    COLLECTIONS.map(({ name, role }) =>
      client
        .get(`/${name}`, { params: { email_like: `^${escapeRegex(target)}$` } })
        .then((res) => res.data.map((u) => ({ ...u, role }))),
    ),
  );
  return results.flat().find((u) => u.email?.toLowerCase() === target) || null;
};

/** تسجيل الدخول: بيرجّع المستخدم أو بيرمي Error برسالة واضحة */
export const loginRequest = async (email, password) => {
  const found = await findUserByEmail(email);
  if (!found) throw new Error("INVALID_EMAIL");
  if (found.password && found.password !== password) throw new Error("INVALID_PASSWORD");
  return found;
};

/** إنشاء حساب: role = "patient" | "doctor" */
export const registerRequest = async (role, data) => {
  const collection = role === "doctor" ? "doctors" : "patients";
  const res = await client.post(`/${collection}`, { ...data, role });
  return res.data;
};

export const updateUserRequest = async (role, id, data) => {
  const collection = role === "doctor" ? "doctors" : role === "admin" ? "admins" : "patients";
  return (await client.patch(`/${collection}/${id}`, data)).data;
};

const collectionOf = (role) =>
  COLLECTIONS.find((c) => c.role === role)?.name || "patients";

export const getUser = async (role, id) => ({
  ...(await client.get(`/${collectionOf(role)}/${id}`)).data,
  role,
});

export const getAllUsers = async () => {
  const [doctors, patients, admins] = await Promise.all(
    COLLECTIONS.map(({ name }) => client.get(`/${name}`).then((r) => r.data)),
  );
  return [
    ...doctors.map((u) => ({ ...u, role: "doctor" })),
    ...patients.map((u) => ({ ...u, role: "patient" })),
    ...admins.map((u) => ({ ...u, role: "admin" })),
  ];
};
