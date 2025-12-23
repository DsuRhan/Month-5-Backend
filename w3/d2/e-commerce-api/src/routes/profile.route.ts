//src/routes/profile.route.ts
import { Router } from "express";
import { ProfileRepository } from "../repositories/profile.repository";
import { ProfileController } from "../controllers/profile.controller";
import {
    CreateProfileService, 
    GetProfileService,
    UpdateProfileService,
    DeleteProfileService
} from "../services/profile.service";
import { createProfileValidation } from "../middlewares/profile.validation";
import { validate } from "../utils/validate";

const router = Router();
const repo = new ProfileRepository();
const controller = new ProfileController(
  new CreateProfileService(repo),
  new GetProfileService(repo),
  new UpdateProfileService(repo),
  new DeleteProfileService(repo)
);

router.post("/profile", createProfileValidation, validate, controller.store);
router.get("/profile", controller.show);
router.put("/profile", controller.update);
router.delete("/profile", controller.destroy);

export default router;
