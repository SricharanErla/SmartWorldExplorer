import apiClient from "./apiClient";

const hotelService = {
  async getAll() {
    const response = await apiClient.get("/hotels");
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/hotels/${id}`);
    return response.data;
  },

  async getByDestination(destinationId) {
    const response = await apiClient.get(`/hotels/destination/${destinationId}`);
    return response.data;
  },

  async create(destinationId, payload) {
    const response = await apiClient.post("/hotels", payload, {
      params: { destinationId }
    });
    return response.data;
  },

  async update(id, destinationId, payload) {
    const response = await apiClient.put(`/hotels/${id}`, payload, {
      params: { destinationId }
    });
    return response.data;
  },

  async remove(id) {
    await apiClient.delete(`/hotels/${id}`);
  }
};

export default hotelService;
