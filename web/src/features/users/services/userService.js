import api from "../../../lib/axios.js";

const getUsers = async () => {
  const response = await api.get("/users");

  return response.data.data;
};

const createUser = async (userData) => {
  const response = await api.post("/users", userData);

  return response.data.data;
};

const updateUser = async (userId, userData) => {
  const response = await api.patch(`/users/${userId}`, userData);

  return response.data.data;
};

const deactivateUser = async (userId) => {
  const response = await api.patch(`/users/${userId}/deactivate`);

  return response.data.data;
};

const activateUser = async (userId) => {
  const response = await api.patch(`/users/${userId}/activate`);

  return response.data.data;
};

const deleteUser = async (userId) => {
  const response = await api.delete(`/users/${userId}`);

  return response.data.data;
};

export default { 
  getUsers, 
  createUser, 
  updateUser, 
  deactivateUser,
  activateUser,
  deleteUser
};
