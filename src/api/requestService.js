import api from "./axios";

export const getRequests = async () => await api.get("/requests");
export const createRequest = async (data) => await api.post("/requests", data);
export const updateRequestStatus = async (id, status) =>
  await api.put(`/requests/${id}/status`, { status });
export const deleteRequest = async (id) => await api.delete(`/requests/${id}`);
