import { Router } from 'express';
import {
getAllCategories,
getCategoryById,
createCategory,
updateCategory,
deleteCategory
} from '../controllers/category.controller';
import { validate, getCategoryByIdValidation, createCategoryValidation } from '../middlewares/category.validation';


const router = Router();


router.get('/categories', getAllCategories);
router.get('/categories/:id', validate(getCategoryByIdValidation), getCategoryById);
router.post('/categories', validate(createCategoryValidation), createCategory);
router.put('/categories/:id', validate(getCategoryByIdValidation.concat(createCategoryValidation as any)), updateCategory);
router.delete('/categories/:id', validate(getCategoryByIdValidation), deleteCategory);

export default router;