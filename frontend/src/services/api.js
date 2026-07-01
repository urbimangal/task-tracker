import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api/tasks";

export const fetchTasks = (status = "") => {
  const query = status ? `?status=${status}` : "";
  return axios.get(API_URL + query);
};

export const fetchTaskById = (id) => {
  return axios.get(API_URL + "/" + id);
};

export const createTask = (taskData) => {
  return axios.post(API_URL, taskData);
};

export const updateTask = (id, taskData) => {
  return axios.put(API_URL + "/" + id, taskData);
};

export const deleteTask = (id) => {
  return axios.delete(API_URL + "/" + id);
};
