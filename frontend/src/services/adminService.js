import api from "./api";

export const addPricingRule = (rule) =>
  api.post("/admin/pricing-rule", rule);

export const addCourt = (court) =>
  api.post("/admin/courts", court);
