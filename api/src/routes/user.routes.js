import { Router } from "express";
import userController from "../controllers/user.controller.js";
import authMiddleware from "../middleware/auth.js";
import requirePermission from "../middleware/permission.js";
import validate from "../middleware/validate.js";
import { createUserSchema, updateUserSchema } from "../schemas/user.schema.js";

const router = Router();

router.use(authMiddleware);
router.use(requirePermission("users.manage"));

router.get("/", userController.getAllUsers);

router.post("/", validate(createUserSchema), userController.createUser);

router.patch("/:userId", validate(updateUserSchema), userController.updateUser);

router.patch("/:userId/deactivate", userController.deactivateUser);

export default router;
