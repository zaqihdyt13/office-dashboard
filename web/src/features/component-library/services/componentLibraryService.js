import api from "../../../lib/axios.js";

const getComponents = async () => {
  const response = await api.get("/component-library");

  return response.data.data;
};

export default { getComponents };
