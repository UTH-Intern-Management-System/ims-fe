import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8088/api/v1",
    headers: {
        "Content-Type": "application/json",
    },
});

// Gắn Authorization header cho mọi request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("ims-token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const internService = {
    getAll: () => api.get("/interns/get-all"),
    getById: (id) => api.get(`/interns/get/${id}`),
    create: (data) => api.post("/interns/apply", data),
    update: (id, data) => api.put(`/interns/update/${id}`, data),
    remove: (id) => api.delete(`/interns/delete/${id}`),
    updateStatus: (id, status) =>
        api.put(`/interns/${id}/status?status=${status}`),
    getTotal: () => api.get("/interns/total"),
};

export default internService;
