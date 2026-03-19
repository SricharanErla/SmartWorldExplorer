import apiClient from "./apiClient";

const reviewService = {
  async getAll() {
    const response = await apiClient.get("/reviews");
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/reviews/${id}`);
    return response.data;
  },

  async getByUser(userId) {
    const response = await apiClient.get(`/reviews/user/${userId}`);
    return response.data;
  },

  async getByDestination(destinationId) {
    const response = await apiClient.get(`/reviews/destination/${destinationId}`);
    return response.data;
  },

  async getByHotel(hotelId) {
    const response = await apiClient.get(`/reviews/hotel/${hotelId}`);
    return response.data;
  },

  async getByRestaurant(restaurantId) {
    const response = await apiClient.get(`/reviews/restaurant/${restaurantId}`);
    return response.data;
  },

  async getByTrip(tripId) {
    const response = await apiClient.get(`/reviews/trip/${tripId}`);
    return response.data;
  },

  async create(userId, payload) {
    const response = await apiClient.post("/reviews", payload, {
      params: { userId }
    });
    return response.data;
  },

  async update(id, payload) {
    const response = await apiClient.put(`/reviews/${id}`, payload);
    return response.data;
  },

  async remove(id) {
    await apiClient.delete(`/reviews/${id}`);
  }
};

export default reviewService;
