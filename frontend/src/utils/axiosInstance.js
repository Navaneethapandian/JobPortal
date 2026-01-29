import axios from "axios";
import { BASE_URL } from "./apiPath";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    if (status === 403) {
      alert("You are not authorized to perform this action");
    }

    if (status >= 500) {
      alert("Server error. Please try again later.");
    }

    return Promise.reject(error);
  }
);

export default api;
