import api from "./axios";

export const registerUser = async (data) =>
  await api.post("/auth/register", data);
export const loginUser = async (data) => await api.post("/auth/login", data);
export const getProfile = async () => await api.get("/auth/profile/me");
