import { Router } from "express";
import componentLibraryController from "../controllers/component-library.controller.js";
import authMiddleware from "../middleware/auth.js";
import requirePermission from "../middleware/permission.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  requirePermission("component-library.view"),
  componentLibraryController.getComponents,
);

export default router;
