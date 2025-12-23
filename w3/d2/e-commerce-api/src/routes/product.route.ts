//src/routes/product.route.ts
import { Router } from 'express';
import { ProductController } from '../controllers/product.controller';
import { ProductRepository } from '../repositories/product.repository';
import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  updateProductService,
  deleteProductService,
  getProductStatsService
} from '../services/product.service';
import { authenticate } from '../middlewares/auth.middleware';
import { upload } from '../middlewares/upload.middleware';
import { validate } from '../utils/validate';
import {
  createProductValidation,
  getProductByIdValidation
} from '../middlewares/product.validation';

const router = Router();

const repo = new ProductRepository();

const controller = new ProductController(
  new getAllProductsService(repo),
  new getProductByIdService(repo),
  new createProductService(repo),
  new updateProductService(repo),
  new deleteProductService(repo),
  new getProductStatsService(repo)
);

router.get('/products', authenticate, controller.getAllProducts);
router.get('/products/:id', authenticate, validate(getProductByIdValidation), controller.getProductById);
router.get('/products/stats', authenticate, controller.getStats);
router.post('/products', authenticate, upload.single('image'), validate(createProductValidation), controller.createProduct);
router.put('/products/:id', authenticate, upload.single('image'), validate(createProductValidation), controller.updateProduct);
router.delete('/products/:id', authenticate, validate(getProductByIdValidation), controller.deleteProduct);

export default router;
