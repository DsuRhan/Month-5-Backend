//src/routes/profile.route.ts
import { Router } from "express";
import { ProfileRepository } from "../repositories/profile.repository.js";
import { ProfileController } from "../controllers/profile.controller.js";
import { CreateProfileService, GetProfileService, UpdateProfileService, DeleteProfileService } from "../services/profile.service.js";
import { createProfileValidation } from "../middlewares/profile.validation.js";
import { validate } from "../utils/validate.js";
const router = Router();
const repo = new ProfileRepository();
const controller = new ProfileController(new CreateProfileService(repo), new GetProfileService(repo), new UpdateProfileService(repo), new DeleteProfileService(repo));
router.post("/profile", createProfileValidation, validate, controller.store);
router.get("/profile", controller.show);
router.put("/profile", controller.update);
router.delete("/profile", controller.destroy);
export default router;
//# sourceMappingURL=profile.route.js.map
