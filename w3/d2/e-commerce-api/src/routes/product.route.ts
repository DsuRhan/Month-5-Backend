import { Router } from 'express';
import { ProductController } from '../controllers/product.controller';
import { ProductRepository } from '../repositories/product.repository';
import {
  GetAllProductsService,
  GetProductByIdService,
  CreateProductService,
  UpdateProductService,
  DeleteProductService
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
  new GetAllProductsService(repo),
  new GetProductByIdService(repo),
  new CreateProductService(repo),
  new UpdateProductService(repo),
  new DeleteProductService(repo)
);

router.get('/products', authenticate, controller.getAllProducts);
router.get('/products/:id', authenticate, validate(getProductByIdValidation), controller.getProductById);
router.post('/products', authenticate, upload.single('image'), validate(createProductValidation), controller.createProduct);
router.put('/products/:id', authenticate, upload.single('image'), validate(createProductValidation), controller.updateProduct);
router.delete('/products/:id', authenticate, validate(getProductByIdValidation), controller.deleteProduct);

export default router;
