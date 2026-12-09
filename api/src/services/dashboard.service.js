import withRlsContext from "../utils/with-rls-context.js";
import dashboardRepository from "../repositories/dashboard.repository.js";

const getRecords = async (userId) => {
  return withRlsContext(userId, async (client) => {
    return dashboardRepository.findAllRecords(client);
  });
};

const getChartData = async (userId) => {
  return withRlsContext(userId, async (client) => {
    return dashboardRepository.getChartData(client);
  });
};

export default { getRecords, getChartData };
