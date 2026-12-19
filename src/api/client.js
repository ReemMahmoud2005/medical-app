import axios from "axios";

/** Axios instance واحد للمشروع كله */
const client = axios.create({
  baseURL: import.meta.env?.VITE_API_URL || "http://localhost:3001",
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});

/** رسالة خطأ موحّدة وسهلة العرض في الـ UI */
client.interceptors.response.use(
  (res) => res,
  (error) => {
    let message = "Something went wrong. Please try again.";
    if (error.code === "ECONNABORTED") message = "Request timed out.";
    else if (!error.response) message = "Cannot reach the server. Is json-server running?";
    else if (error.response.status === 404) message = "Requested data was not found.";
    else if (error.response.status >= 500) message = "Server error. Please try again later.";
    error.userMessage = message;
    return Promise.reject(error);
  },
);

export default client;
