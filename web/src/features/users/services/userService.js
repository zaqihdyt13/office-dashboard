import api from "../../../lib/axios.js";

const getUsers = async () => {
  const response = await api.get("/users");

  return response.data.data;
};

const createUser = async (userData) => {
  const response = await api.post("/users", userData);

  return response.data.data;
};

export default { getUsers, createUser };
