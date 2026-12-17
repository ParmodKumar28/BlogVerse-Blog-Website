import client from "./client";

const data = (response) => response.data;

export const usersApi = {
  register: (details) => client.post("/user/register", details).then(data),
  login: (credentials) => client.post("/user/login", credentials).then(data),
  logout: () => client.post("/user/logout").then(data),
  refresh: () => client.post("/user/refresh").then(data),
  updateProfile: (formData) => client.put("/user/profile", formData).then(data),
};
