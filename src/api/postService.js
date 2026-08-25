import api from "./axios";

export const getPosts = async () => await api.get("/posts");
export const getPost = async (id) => await api.get(`/posts/${id}`);
export const createPost = async (data) => await api.post("/posts", data);
export const updatePost = async (id, data) =>
  await api.put(`/posts/${id}`, data);
export const deletePost = async (id) => await api.delete(`/posts/${id}`);
