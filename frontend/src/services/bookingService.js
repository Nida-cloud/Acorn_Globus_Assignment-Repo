import api from "./api";

export const getCourts = () => api.get("/courts");
export const getPricingRules = () => api.get("/pricing-rules");

export const checkAvailability = (data) =>
  api.post("/bookings/check", data);

export const createBooking = (data) =>
  api.post("/bookings", data);
