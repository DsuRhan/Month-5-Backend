//src/routes/category.route.ts
import { Router } from "express";
import { CategoryRepository } from "../repositories/category.repository.js";
import { GetAllCategoriesService, GetCategoryByIdService, CreateCategoryService, UpdateCategoryService, DeleteCategoryService } from "../services/category.service.js";
import { CategoryController } from "../controllers/category.controller.js";
import { validate } from "../utils/validate.js";
import { getCategoryByIdValidation, createCategoryValidation } from "../middlewares/category.validation.js";
const router = Router();
const repo = new CategoryRepository();
const controller = new CategoryController(new GetAllCategoriesService(repo), new GetCategoryByIdService(repo), new CreateCategoryService(repo), new UpdateCategoryService(repo), new DeleteCategoryService(repo));
router.get("/categories", controller.getAll);
router.get("/categories/:id", validate(getCategoryByIdValidation), controller.getById);
router.post("/categories", validate(createCategoryValidation), controller.create);
router.put("/categories/:id", validate([...getCategoryByIdValidation, ...createCategoryValidation]), controller.update);
router.delete("/categories/:id", validate(getCategoryByIdValidation), controller.delete);
export default router;
//# sourceMappingURL=category.route.js.map
