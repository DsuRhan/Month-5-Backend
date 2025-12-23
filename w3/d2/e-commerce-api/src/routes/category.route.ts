//src/routes/category.route.ts
import { Router } from 'express';
import { CategoryRepository } from '../repositories/category.repository';
import {
  GetAllCategoriesService,
  GetCategoryByIdService,
  CreateCategoryService,
  UpdateCategoryService,
  DeleteCategoryService
} from '../services/category.service';
import { CategoryController } from '../controllers/category.controller';
import { validate } from '../utils/validate';
import { getCategoryByIdValidation, createCategoryValidation } from '../middlewares/category.validation';

const router = Router();
const repo = new CategoryRepository();

const controller = new CategoryController(
  new GetAllCategoriesService(repo),
  new GetCategoryByIdService(repo),
  new CreateCategoryService(repo),
  new UpdateCategoryService(repo),
  new DeleteCategoryService(repo)
);

router.get('/categories', controller.getAll);
router.get('/categories/:id', validate(getCategoryByIdValidation), controller.getById);
router.post('/categories', validate(createCategoryValidation), controller.create);
router.put('/categories/:id', validate([...getCategoryByIdValidation, ...createCategoryValidation]), controller.update);
router.delete('/categories/:id', validate(getCategoryByIdValidation), controller.delete);

export default router;
