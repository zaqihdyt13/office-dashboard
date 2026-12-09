import { Router } from "express";

import dashboardController from "../controllers/dashboard.controller.js";
import authMiddleware from "../middleware/auth.js";
import requirePermission from "../middleware/permission.js";

const router = Router();

router.use(authMiddleware);

router.get("/records", requirePermission("dashboard.table"), dashboardController.getRecords);

router.get("/charts", requirePermission("dashboard.charts"), dashboardController.getChartData);

export default router;
