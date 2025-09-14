import axios from 'axios';

const API_URL = 'http://localhost:8081/api/v1/training-programs';

const trainingService = {
    getAllPrograms: () => axios.get(`${API_URL}/get-all`),
    createProgram: (data) => axios.post(`${API_URL}/create`, data),
    updateProgram: (id, data) => axios.put(`${API_URL}/update/${id}`, data),
    deleteProgram: (id) => axios.delete(`${API_URL}/delete/${id}`),
    getTotal: () => axios.get(`${API_URL}/total`)
};

export default trainingService;
