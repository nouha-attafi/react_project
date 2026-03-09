import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

export const getProperties = () => api.get("/properties");

export const getProperty = (id) => api.get(`/properties/${id}`);

export const updateProperty = (id, data) => api.put(`/properties/${id}`, data);