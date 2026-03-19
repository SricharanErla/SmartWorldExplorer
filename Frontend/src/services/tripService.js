import apiClient from "./apiClient";

const tripService = {
  async getAll() {
    const response = await apiClient.get("/trips");
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/trips/${id}`);
    return response.data;
  },

  async getByUser(userId) {
    const response = await apiClient.get(`/trips/user/${userId}`);
    return response.data;
  },

  async create(userId, payload) {
    const response = await apiClient.post("/trips", payload, {
      params: { userId }
    });
    return response.data;
  },

  async update(id, userId, payload) {
    const response = await apiClient.put(`/trips/${id}`, payload, {
      params: { userId }
    });
    return response.data;
  },

  async remove(id) {
    await apiClient.delete(`/trips/${id}`);
  }
};

export default tripService;
