import { Router } from "express";
import validate from "../middleware/validate.js";
import { loginSchema } from "../schemas/auth.schema.js";
import authController from "../controllers/auth.controller.js";

const router = Router();

router.post("/login", validate(loginSchema), authController.login);

export default router;
