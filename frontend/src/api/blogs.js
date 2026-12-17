import client from "./client";

const data = (response) => response.data;

export const blogsApi = {
  list: () => client.get("/blog").then(data),
  get: (id) => client.get(`/blog/${id}`).then(data),
  create: (blog) => client.post("/blog", blog).then(data),
  update: (id, blog) => client.put(`/blog/${id}`, blog).then(data),
  remove: (id) => client.delete(`/blog/${id}`).then(data),
};
