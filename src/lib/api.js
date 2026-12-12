import axios from "axios";

export const BACKEND_URL = "";
export const API = "/api";

export const apiClient = axios.create({
  baseURL: API,
  headers: {
    "Content-Type": "application/json",
  },
});
