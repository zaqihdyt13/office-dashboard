import api from "../../../lib/axios.js";

const getUsers = async () => {
  const response = await api.get("/users");

  return response.data.data;
};

export default { getUsers };
