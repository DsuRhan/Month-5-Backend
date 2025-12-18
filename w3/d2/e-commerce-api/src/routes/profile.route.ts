import { Router } from "express";
import { store, show, update, destroy } from "../controllers/profile.controller";
import { createProfileValidation } from "../middlewares/profile.validation";
import { validate } from "../utils/validate";
import { upload } from "../middlewares/upload.middleware";

const router = Router();

router.post("/profile", upload.single('image'), createProfileValidation, validate, store);
router.get("/profile", show);
router.put("/profile", upload.none(), update);
router.delete("/profile", destroy);

export default router;
