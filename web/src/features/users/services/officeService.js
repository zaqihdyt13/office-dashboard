import api from "../../../lib/axios.js";

const getOffices = async () => {
  const response = await api.get("/offices");

  return response.data.data;
};

export default { getOffices };
