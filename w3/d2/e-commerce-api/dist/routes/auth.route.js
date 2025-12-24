// src/routes/auth.route.ts
import { Router } from "express";
import { AuthController } from "../controllers/auth.controller.js";
import { AuthRepository } from "../repositories/auth.repository.js";
import { RegisterService, LoginService } from "../services/auth.service.js";
import { validate } from "../utils/validate.js";
import { registerValidation, loginValidation } from "../middlewares/auth.validation.js";
import { upload } from "../middlewares/upload.middleware.js";
const router = Router();
const authRepo = new AuthRepository();
const registerSvc = new RegisterService(authRepo);
const loginSvc = new LoginService(authRepo);
const authController = new AuthController(registerSvc, loginSvc);
router.post("/auth/register", upload.none(), validate(registerValidation), authController.register);
router.post("/auth/login", validate(loginValidation), authController.login);
export default router;
//# sourceMappingURL=auth.route.js.map
