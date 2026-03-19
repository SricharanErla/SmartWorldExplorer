import apiClient from "./apiClient";

const travelService = {
  async plan(payload) {
    const response = await apiClient.post("/travel/plan", payload);
    return response.data;
  }
};

export default travelService;
