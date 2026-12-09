import { Router } from "express";
import officeController from "../controllers/office.controller.js";
import authMiddleware from "../middleware/auth.js";
import requirePermission from "../middleware/permission.js";

const router = Router();

router.use(authMiddleware);

router.get("/", requirePermission("users.manage"), officeController.getAllOffices);

export default router;
