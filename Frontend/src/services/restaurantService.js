import apiClient from "./apiClient";

const restaurantService = {
  async getAll() {
    const response = await apiClient.get("/restaurants");
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/restaurants/${id}`);
    return response.data;
  },

  async getByDestination(destinationId) {
    const response = await apiClient.get(`/restaurants/destination/${destinationId}`);
    return response.data;
  },

  async create(destinationId, payload) {
    const response = await apiClient.post("/restaurants", payload, {
      params: { destinationId }
    });
    return response.data;
  },

  async update(id, destinationId, payload) {
    const response = await apiClient.put(`/restaurants/${id}`, payload, {
      params: { destinationId }
    });
    return response.data;
  },

  async remove(id) {
    await apiClient.delete(`/restaurants/${id}`);
  }
};

export default restaurantService;
