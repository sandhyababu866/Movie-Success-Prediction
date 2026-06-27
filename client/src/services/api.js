import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

// 🔮 Predict
export const predictMovie = async (data) => {
  const token = localStorage.getItem("token");

  const res = await API.post("/predict", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

// 🔐 Login
export const loginUser = async (data) => {
  const res = await API.post("/auth/login", data);

  return res.data;
};

// 📝 Register
export const registerUser = async (data) => {
  const res = await API.post("/auth/register", data);

  return res.data;
};

// 📊 Get History
export const getHistory = async () => {
  const token = localStorage.getItem("token");

  const res = await API.get("/history", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

// 🗑 Delete Prediction
export const deletePrediction = async (id) => {
  const token = localStorage.getItem("token");

  const res = await API.delete(`/history/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};