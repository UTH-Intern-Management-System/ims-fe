// src/services/skillAssessmentService.js
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8085/api/v1/skill-assessments", // đổi port nếu khác
    headers: {
        "Content-Type": "application/json",
    },
});

// Thêm JWT token nếu có
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const skillAssessmentService = {
    // POST /api/v1/skill-assessments
    create: (data) => api.post("/", data),

    // GET /api/v1/skill-assessments
    getAll: () => api.get("/"),

    // GET /api/v1/skill-assessments/intern/{internTrainingId}
    getByIntern: (internTrainingId) => api.get(`/intern/${internTrainingId}`),

    // GET /api/v1/skill-assessments/module/{moduleId}
    getByModule: (moduleId) => api.get(`/module/${moduleId}`),

    // GET /api/v1/skill-assessments/mentor/{mentorId}
    getByMentor: (mentorId) => api.get(`/mentor/${mentorId}`),
};

export default skillAssessmentService;
