import axios from "axios";

const BASE_URL = "http://localhost:8085/admin";

const adminApi = {
  getAllOrders: async () => {
    const res = await axios.get(`${BASE_URL}/orders`);
    return res.data;
  },

  updateOrderStatus: async (orderId, status) => {
    const res = await axios.put(
      `${BASE_URL}/orders/${orderId}/status`,
      null,
      { params: { status } }
    );
    return res.data;
  },
};

export default adminApi;