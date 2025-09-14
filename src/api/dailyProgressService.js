// src/services/dailyProgressService.js
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8088/api/v1/daily-progress",
    headers: {
        "Content-Type": "application/json",
    },
});

// Gắn token vào mọi request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token"); // JWT lưu trong localStorage
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const dailyProgressService = {
    // POST /api/v1/daily-progress
    create: (data) => api.post("", data),

    // GET /api/v1/daily-progress
    getAll: () => api.get(""),

    // GET /api/v1/daily-progress/intern/{internId}
    getByIntern: (internId) => api.get(`/intern/${internId}`),

    // GET /api/v1/daily-progress/mentor/{mentorId}
    getByMentor: (mentorId) => api.get(`/mentor/${mentorId}`),

    // PUT /api/v1/daily-progress/{id}
    update: (id, data) => api.put(`/${id}`, data),

    // DELETE /api/v1/daily-progress/{id}
    remove: (id) => api.delete(`/${id}`),
};

export default dailyProgressService;
