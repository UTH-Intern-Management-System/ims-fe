import axios from "axios";

const API_BASE = "http://localhost:8082/api/v1/interviews";

const interviewService = {
    getAll: () => axios.get(`${API_BASE}/get-all`),
    getById: (id) => axios.get(`${API_BASE}/get/${id}`),
    create: (data) => axios.post(`${API_BASE}/create`, data),
    update: (id, data) => axios.put(`${API_BASE}/update/${id}`, data),
    delete: (id) => axios.delete(`${API_BASE}/delete/${id}`),
    getTotal: () => axios.get(`${API_BASE}/total`),
};

export default interviewService;
