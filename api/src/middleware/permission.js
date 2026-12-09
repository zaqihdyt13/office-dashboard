import userRepository from "../repositories/user.repository.js";

const requirePermission = (requiredPermission) => {
  return async (req, res, next) => {
    try {
      const permissions = await userRepository.findPermissionsByUserId(req.user.id);

      if (!permissions.includes(requiredPermission)) {
        return res.status(403).json({
          success: false,
          message: "You do not have permission to access this resource",
        });
      }

      req.user.permissions = permissions;

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default requirePermission;
