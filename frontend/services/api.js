import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000",
  timeout: 20000
});

const AUTH_STORAGE_KEY = "mednova_ai_auth_session";

export const saveAuthSession = (authResponse) => {
  if (typeof window === "undefined") return;
  const payload = {
    access_token: authResponse?.access_token || "",
    token_type: authResponse?.token_type || "",
    expires_at: authResponse?.expires_at || "",
    user: authResponse?.user || null
  };
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(payload));
  window.dispatchEvent(new Event("mednova-ai-auth-changed"));
};

export const getAuthSession = () => {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const clearAuthSession = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_STORAGE_KEY);
  window.dispatchEvent(new Event("mednova-ai-auth-changed"));
};

export const register = (payload) => api.post("/auth/register", payload);
export const login = (payload) => api.post("/auth/login", payload);

export const createAppointment = (payload) => api.post("/appointment/", payload);
export const listAppointments = (userId) =>
  api.get("/appointment/", { params: userId ? { user_id: userId } : {} });

export const sendChatMessage = (payload) => api.post("/chatbot/message", payload);
export const uploadKnowledgeDoc = (file) => {
  const form = new FormData();
  form.append("file", file);
  return api.post("/chatbot/upload-doc", form);
};

export const generateHealthPlan = (payload) => api.post("/health/plan", payload);

export const analyzeFile = (file) => {
  const form = new FormData();
  form.append("file", file);
  return api.post("/vision/analyze", form);
};

export default api;
