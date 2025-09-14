// src/services/recruitmentService.js
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8088/api/v1/internships",
    headers: {
        "Content-Type": "application/json",
    },
});

// Interceptor để tự động gắn Bearer Token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token"); // JWT lưu trong localStorage
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const recruitmentService = {
    getAllCampaigns: () => api.get("/get-all"),
    getById: (id) => api.get(`/get/${id}`),
    getByCreatedBy: (userId) => api.get(`/created-by/${userId}`),
    createCampaign: (data) => api.post("/create", data),
    updateCampaign: (id, data) => api.put(`/${id}`, data),
    deleteCampaign: (id) => api.delete(`/${id}`),
    getTotal: () => api.get("/total"),
};

export default recruitmentService;
