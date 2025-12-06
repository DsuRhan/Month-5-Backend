import { Router } from 'express';
import {
getAllCategories,
getCategoryById,
createCategory,
updateCategory,
deleteCategory
} from '../controllers/category.controller';
import { validate, getCategoryByIdValidation, categoryCreateValidation } from '../middlewares/category.validation';


const router = Router();


router.get('/categories', getAllCategories);
router.get('/categories/:id', validate(getCategoryByIdValidation), getCategoryById);
router.post('/categories', validate(categoryCreateValidation), createCategory);
router.put('/categories/:id', validate(getCategoryByIdValidation.concat(categoryCreateValidation as any)), updateCategory);
router.delete('/apicategories/:id', validate(getCategoryByIdValidation), deleteCategory);

export default router;