import axios from "axios";
import { apiBase, getToken } from "./storage";

const api = axios.create({
  baseURL: apiBase() + "/api",
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
