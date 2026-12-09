import dashboardService from "../services/dashboard.service.js";

const getRecords = async (req, res, next) => {
  try {
    const records = await dashboardService.getRecords(req.user.id);

    res.status(200).json({
      success: true,
      message: "Dashboard records retrieved successfully",
      data: records,
    });
  } catch (error) {
    next(error);
  }
};

const getChartData = async (req, res, next) => {
  try {
    const charts = await dashboardService.getChartData(req.user.id);

    res.status(200).json({
      success: true,
      message: "Dashboard chart data retrieved successfully",
      data: charts,
    });
  } catch (error) {
    next(error);
  }
};

export default { getRecords, getChartData };
