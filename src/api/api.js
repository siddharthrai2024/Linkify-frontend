import axios from "axios";

const api = axios.create({
    baseURL: "https://linkify-backend-sbqr.onrender.com"
});

// Automatically attach JWT token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("JWT_TOKEN");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
