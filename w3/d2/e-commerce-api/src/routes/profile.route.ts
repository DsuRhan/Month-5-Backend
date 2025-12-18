import { Router } from "express";
import { store, show, update, destroy } from "../controllers/profile.controller";
import { createProfileValidation } from "../middlewares/profile.validation";
import { validate } from "../utils/validate";

const router = Router();

router.post("/profile", createProfileValidation, validate, store);
router.get("/profile", show);
router.put("/profile", update);
router.delete("/profile", destroy);

export default router;
