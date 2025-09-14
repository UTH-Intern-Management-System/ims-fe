import React, { createContext, useState, useEffect } from "react";

// Tạo Context
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Kiểm tra session khi load app
  useEffect(() => {
    const savedUser = localStorage.getItem("ims_user");
    const savedToken = localStorage.getItem("ims_token");
    const expiry = localStorage.getItem("ims_session_expiry");

    try {
      if (
        savedUser &&
        savedUser !== "undefined" && // tránh lỗi parse "undefined"
        savedToken &&
        expiry
      ) {
        const now = new Date().getTime();
        if (now < parseInt(expiry)) {
          setUser(JSON.parse(savedUser));
          setToken(savedToken);
        } else {
          logout(); // session hết hạn
        }
      }
    } catch (err) {
      console.error("Error parsing saved user:", err);
      localStorage.removeItem("ims_user");
      localStorage.removeItem("ims_token");
      localStorage.removeItem("ims_session_expiry");
    }

    setLoading(false);
  }, []);

  // 🔹 Login với API backend
  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/v1/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        return { success: false, error: "Invalid credentials" };
      }

      const data = await response.json();
      // Backend trả về: { token, userId, fullName, roleId, imageUrl }
      const { token, userId, fullName, roleId, imageUrl } = data;

      const user = { userId, fullName, roleId, imageUrl };

      setUser(user);
      setToken(token);

      // Lưu vào localStorage
      localStorage.setItem("ims_user", JSON.stringify(user));
      localStorage.setItem("ims_token", token);

      // Session 24h
      const expiryTime = new Date().getTime() + 24 * 60 * 60 * 1000;
      localStorage.setItem("ims_session_expiry", expiryTime.toString());

      return { success: true, user };
    } catch (err) {
      console.error("Login error:", err);
      return { success: false, error: "Something went wrong" };
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Logout
  const logout = async () => {
    try {
      if (token) {
        await fetch("http://localhost:8080/api/v1/users/logout", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem("ims_user");
      localStorage.removeItem("ims_token");
      localStorage.removeItem("ims_session_expiry");
    }
  };

  // 🔹 API call helper (tự động kèm JWT)
  const authFetch = async (url, options = {}) => {
    const headers = {
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
    };
    const res = await fetch(url, { ...options, headers });
    if (res.status === 401) {
      logout();
    }
    return res;
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, logout, authFetch }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook để các component khác dùng
export const useAuth = () => React.useContext(AuthContext);
