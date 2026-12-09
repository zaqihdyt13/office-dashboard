import officeService from "../services/office.service.js";

const getAllOffices = async (req, res, next) => {
  try {
    const offices = await officeService.getAllOffices();

    res.status(200).json({
      success: true,
      message: "Offices retrieved successfully",
      data: offices,
    });
  } catch (error) {
    next(error);
  }
};

export default { getAllOffices };
