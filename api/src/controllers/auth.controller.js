import authService from "../services/auth.service.js";

const login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body);

    res.status(200).json({
      success: true,
      message: "Login successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export default { login };
