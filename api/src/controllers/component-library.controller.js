import componentLibraryService from "../services/component-library.service.js";

const getComponents = (req, res, next) => {
  try {
    const components = componentLibraryService.getComponents();

    res.status(200).json({
      success: true,
      message: "Component library retrieved successfully",
      data: components,
    });
  } catch (error) {
    next(error);
  }
};

export default { getComponents };
