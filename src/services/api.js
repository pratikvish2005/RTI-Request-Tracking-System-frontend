// API service - handles all HTTP requests to the backend
import axios from "axios";

// Base URL for backend API
const API_URL =
    import.meta.env.VITE_API_URL ||
    "https://rti-request-tracking-system-backend.onrender.com/api";

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach token to every request automatically
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// --- Auth APIs ---

export const registerUser = (data) => api.post("/auth/register", data);

export const loginUser = (data) => api.post("/auth/login", data);

export const logoutUser = () => api.post("/auth/logout");

// --- RTI APIs ---

export const createRTIRequest = (data) => api.post("/rti/create", data);

export const getMyRequests = () => api.get("/rti/my");

export const getAllRequests = () => api.get("/rti/all");

export const updateRTIStatus = (id, status) =>
    api.put(`/rti/status/${id}`, { status });

export default api;
