import axios from "axios";

export const apiBase = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL: apiBase + "/api",
  headers: {
    "Content-Type": "application/json"
  }
});
