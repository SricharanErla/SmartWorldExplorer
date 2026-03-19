import apiClient from "./apiClient";

const destinationService = {
  async getAll() {
    const response = await apiClient.get("/destinations");
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/destinations/${id}`);
    return response.data;
  },

  async create(payload) {
    const response = await apiClient.post("/destinations", payload);
    return response.data;
  },

  async update(id, payload) {
    const response = await apiClient.put(`/destinations/${id}`, payload);
    return response.data;
  },

  async remove(id) {
    await apiClient.delete(`/destinations/${id}`);
  },

  async findByCountry(country) {
    const response = await apiClient.get(`/destinations/country/${country}`);
    return response.data;
  },

  async findByCity(city) {
    const response = await apiClient.get(`/destinations/city/${city}`);
    return response.data;
  },

  async searchByName(name) {
    const response = await apiClient.get("/destinations/search", { params: { name } });
    return response.data;
  }
};

export default destinationService;
