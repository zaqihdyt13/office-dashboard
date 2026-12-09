import api from "../../../lib/axios.js";

const getCharts = async () => {
  const response = await api.get("/dashboard/charts");

  return response.data.data;
};

const getRecords = async () => {
  const response = await api.get("/dashboard/records");

  return response.data.data;
};

export default { getCharts, getRecords };
