// src/api/hrService.js
import axios from "axios";

const API_BASE = "http://localhost:8088/api/v1";

const hrService = {
    getTotalInterviews: () => axios.get("http://localhost:8082/api/v1/interviews/total"),
    // === INTERN APIs ===

    getAllInterns: () => axios.get(`${API_BASE}/interns/get-all`),

    getTotalInterns: () => axios.get(`${API_BASE}/interns/total`),

    applyIntern: (data) => axios.post(`${API_BASE}/interns/apply`, data),

    getInternById: (id) => axios.get(`${API_BASE}/interns/get/${id}`),

    updateIntern: (id, data) => axios.put(`${API_BASE}/interns/${id}`, data),

    updateInternStatus: (id, status) =>
        axios.put(`${API_BASE}/interns/update/${id}/status`, null, {
            params: { status },
        }),

    deleteIntern: (id) => axios.delete(`${API_BASE}/interns/${id}`),

    // === INTERNSHIP APIs ===
    getAllInternships: () => axios.get(`${API_BASE}/internships/get-all`),

    getTotalRecruitment: () => axios.get(`${API_BASE}/internships/total`),

    getInternshipById: (id) => axios.get(`${API_BASE}/internships/get/${id}`),

    createInternship: (data) => axios.post(`${API_BASE}/internships/create`, data),

    updateInternship: (id, data) => axios.put(`${API_BASE}/internships/update/${id}`, data),

    deleteInternship: (id) => axios.delete(`${API_BASE}/internships/delete/${id}`),
};

export default hrService;
