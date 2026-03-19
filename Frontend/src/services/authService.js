import apiClient from "./apiClient";

const authService = {
  async login(payload) {
    const response = await apiClient.post("/auth/login", payload);
    return response.data;
  },

  async register(payload) {
    const response = await apiClient.post("/auth/register", payload);
    return response.data;
  }
};

export default authService;
