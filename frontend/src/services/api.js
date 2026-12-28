import axios from "axios";

const api = axios.create({
  baseURL: "/api/v1",
});

export const getErrorMessage = (error) =>
  error.response?.data?.message || "Cannot reach the server. Please try again.";

export default api;