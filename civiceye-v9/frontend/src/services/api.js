import axios from "axios";
import { API_BASE } from "../utils/constants";

const api = axios.create({ baseURL: `${API_BASE}/api` });

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

// Auth
export const sendOTP       = (mobile)       => api.post("/auth/send-otp", { mobile });
export const verifyOTP     = (mobile, otp)  => api.post("/auth/verify-otp", { mobile, otp });
export const login         = (mobile, pass) => api.post("/auth/login", { mobile, password: pass });
export const refreshToken  = ()             => api.post("/auth/refresh");

// Complaints
export const getComplaints    = (params)  => api.get("/complaints", { params });
export const getMyComplaints  = ()        => api.get("/complaints/mine");
export const fileComplaint    = (data)    => api.post("/complaints", data);
export const updateComplaint  = (id, d)   => api.patch(`/complaints/${id}`, d);
export const escalateComplaint = (id)     => api.post(`/complaints/${id}/escalate`);
export const upvoteComplaint  = (id)      => api.post(`/complaints/${id}/upvote`);

// Bills
export const getBills   = ()       => api.get("/bills");
export const payBill    = (id, d)  => api.post(`/bills/${id}/pay`, d);
export const getReceipt = (id)     => api.get(`/bills/${id}/receipt`);

// Advisories
export const getAdvisories    = ()    => api.get("/advisories");
export const publishAdvisory  = (d)   => api.post("/advisories", d);

// Documents
export const uploadDocument = (formData) =>
  api.post("/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });

// Meters
export const submitMeterReading = (d) => api.post("/meters", d);
export const getMeterHistory    = ()  => api.get("/meters/history");

// Connections
export const applyConnection = (d)  => api.post("/connections", d);
export const getConnections  = ()   => api.get("/connections");

// Users (admin)
export const getUsers       = ()       => api.get("/users");
export const updateUser     = (id, d)  => api.patch(`/users/${id}`, d);
export const suspendUser    = (id)     => api.post(`/users/${id}/suspend`);

// Kiosk
export const logKioskSession = (d) => api.post("/kiosk/session", d);

export default api;