import axios from "axios";

const BASE_URL = "http://localhost:8083/payment";

const paymentApi = {
  getWalletBalance: async () => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");

    const res = await axios.get(`${BASE_URL}/balance`, {
      params: { username },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  },

  makePayment: async (amount) => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");

    const res = await axios.post(`${BASE_URL}/pay`, null, {
      params: {
        username,
        amount,
        orderId: 1, // you can replace with real orderId
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  },
};

export default paymentApi;