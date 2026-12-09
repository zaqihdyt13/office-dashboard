import { Router } from "express";

import dashboardController from "../controllers/dashboard.controller.js";
import authMiddleware from "../middleware/auth.js";
import requirePermission from "../middleware/permission.js";

const router = Router();

router.get(
  "/records",
  authMiddleware,
  requirePermission("dashboard.table"),
  dashboardController.getRecords,
);

router.get(
  "/charts",
  authMiddleware,
  requirePermission("dashboard.charts"),
  dashboardController.getChartData,
);

export default router;
