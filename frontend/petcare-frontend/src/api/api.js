import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api",
});

// Attach token to every request if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("petcare_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;

// PET APIs
export const getPets = () => API.get("/pets");

// BOOKING APIs
export const getBookings = () => API.get("/bookings");
export const createBooking = (data) => API.post("/bookings", data);

// DELETE booking
export const deleteBooking = (id) => API.delete(`/bookings/${id}`);