import api from "../../../lib/axios.js";

const getCharts = async () => {
  const response = await api.get("/dashboard/charts");

  return response.data.data;
};

export default { getCharts };
