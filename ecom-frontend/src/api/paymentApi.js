import axios from "axios";

const BASE_URL = "http://localhost:8083/payment";

const paymentApi = {
  // ✅ Get Wallet Balance
  getWalletBalance: async (userId) => {
    const token = localStorage.getItem("token");

    const res = await axios.get(`${BASE_URL}/balance/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  },

  // ✅ Make Payment
  makePayment: async (amount) => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");

    const res = await axios.post(`${BASE_URL}/pay`, null, {
      params: {
        username,
        amount,
        orderId: 1, // 🔥 replace later with real orderId
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  },

  // ✅ ADMIN: Add Money to User Wallet
  addMoneyToUser: async (userId, amount) => {
    const token = localStorage.getItem("token");

    const res = await axios.post(`${BASE_URL}/add`, null, {
      params: {
        userId,
        amount,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  },
};

export default paymentApi;