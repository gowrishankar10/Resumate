import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

const api = axios.create({
  baseURL: `${API_URL}/api`,
});

// Add token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const authAPI = {
  signup: (data: { email: string; password: string; name?: string }) =>
    api.post("/auth/signup", data),
  login: (data: { email: string; password: string }) =>
    api.post("/auth/login", data),
  getMe: () => api.get("/auth/me"),
};

export const resumeAPI = {
  getAll: () => api.get("/resumes"),
  getOne: (id: string) => api.get(`/resumes/${id}`),
  create: (data: any) => api.post("/resumes", data),
  update: (id: string, data: any) => api.put(`/resumes/${id}`, data),
  delete: (id: string) => api.delete(`/resumes/${id}`),
};

export const interviewAPI = {
  getQuestions: (role: string) => api.get(`/interviews/questions/${role}`),
};

export const subscriptionAPI = {
  createCheckoutSession: (plan: "monthly" | "yearly") =>
    api.post("/subscription/create-checkout-session", { plan }),
  getStatus: () => api.get("/subscription/status"),
};

export const adminAPI = {
  getUsers: (adminKey: string) =>
    api.get("/admin/users", { headers: { "x-admin-key": adminKey } }),
  getQuestions: (adminKey: string) =>
    api.get("/admin/questions", { headers: { "x-admin-key": adminKey } }),
  createQuestion: (data: any, adminKey: string) =>
    api.post("/admin/questions", data, { headers: { "x-admin-key": adminKey } }),
  updateQuestion: (id: string, data: any, adminKey: string) =>
    api.put(`/admin/questions/${id}`, data, { headers: { "x-admin-key": adminKey } }),
  deleteQuestion: (id: string, adminKey: string) =>
    api.delete(`/admin/questions/${id}`, { headers: { "x-admin-key": adminKey } }),
  getPayments: (adminKey: string) =>
    api.get("/admin/payments", { headers: { "x-admin-key": adminKey } }),
};

