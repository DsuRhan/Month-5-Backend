import { Router } from "express";
import { register, login } from "../controllers/auth.controller";
import { validate } from "../utils/validate";
import {
  registerValidation,
  loginValidation
} from "../middlewares/auth.validation";
import { upload } from "../middlewares/upload.middleware";

const router = Router();

router.post(
  "/auth/register",
  upload.none(),
  validate(registerValidation),
  register
);

router.post(
  "/auth/login",
    upload.none(),
  validate(loginValidation),
  login
);

export default router;
