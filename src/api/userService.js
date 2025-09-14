import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/v1/users";

// Lấy token từ localStorage
const getAuthHeaders = () => {
  const token = localStorage.getItem("ims_token");
  return {
    Authorization: `Bearer ${token}`,
  };
};

const userService = {
  // 1. Lấy tất cả user
  getAllUsers: () =>
    axios.get(`${API_BASE_URL}/get-all`, {
      headers: getAuthHeaders(),
    }),

  // 2. Lấy thông tin user theo id
  getUserById: (id) =>
    axios.get(`${API_BASE_URL}/get-info/${id}`, {
      headers: getAuthHeaders(),
    }),

  // 3. Tạo user mới
  createUser: (userData) =>
    axios.post(`${API_BASE_URL}/register`, userData, {
      headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    }),

  // 4. Cập nhật user
  updateUser: (id, userData) =>
    axios.put(`${API_BASE_URL}/update/${id}`, userData, {
      headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    }),

  // 5. Xóa user
  deleteUser: (id) =>
    axios.delete(`${API_BASE_URL}/delete/${id}`, {
      headers: getAuthHeaders(),
    }),

  // 6. Lấy tổng số user
  getTotalUsers: () =>
    axios.get(`${API_BASE_URL}/total`, {
      headers: getAuthHeaders(),
    }),

  // 7. Thống kê phân phối theo role
  getRoleDistribution: () =>
    axios.get(`${API_BASE_URL}/role-distribution`, {
      headers: getAuthHeaders(),
    }),

  // 8. Thống kê phân phối theo job
  getJobDistribution: () =>
    axios.get(`${API_BASE_URL}/job-distribution`, {
      headers: getAuthHeaders(),
    }),
};

export default userService;
