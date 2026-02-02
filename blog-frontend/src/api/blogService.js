import api from "./axios";

export const getMyBlogs = () => api.get("/blogs");

export const createBlog = (data) => api.post("/blogs", data);

export const updateBlog = (id, data) => api.put(`/blogs/${id}`, data);

export const deleteBlog = (id) => api.delete(`/blogs/${id}`);
