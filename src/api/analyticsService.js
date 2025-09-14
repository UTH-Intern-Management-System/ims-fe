import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/v1";

const analyticsService = {
    getTotalUsers: (token) => {
        return axios.get(`${API_BASE_URL}/users/total`, {
            headers: { Authorization: `Bearer ${token}` },
        });
    },
    getRoleDistribution: (token) => {
        return axios.get(`${API_BASE_URL}/users/role-distribution`, {
            headers: { Authorization: `Bearer ${token}` },
        });
    },
    getJobDistribution: (token) => {
        return axios.get(`${API_BASE_URL}/users/job-distribution`, {
            headers: { Authorization: `Bearer ${token}` },
        });
    },
};

export default analyticsService;
