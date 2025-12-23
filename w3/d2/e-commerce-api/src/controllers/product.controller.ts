import type { Request, Response } from 'express';
import { asyncHandler } from '../utils/async.handler';
import { successResponse } from '../utils/response';
import {
  GetAllProductsService,
  GetProductByIdService,
  CreateProductService,
  UpdateProductService,
  DeleteProductService
} from '../services/product.service';

export class ProductController {
  constructor(
    private getAllSvc: GetAllProductsService,
    private getByIdSvc: GetProductByIdService,
    private createSvc: CreateProductService,
    private updateSvc: UpdateProductService,
    private deleteSvc: DeleteProductService
  ) {}

  getAllProducts = asyncHandler(async (req: Request, res: Response) => {
    const result = await this.getAllSvc.execute({
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
      search: req.query.search as string,
      sortBy: req.query.sortBy as string,
      sortOrder: req.query.sortOrder as 'asc' | 'desc'
    });

    return successResponse(res, 'Daftar produk', result.products, {
      page: result.currentPage,
      limit: Number(req.query.limit) || 10,
      total: result.totalItems,
      totalPages: result.totalPages
    });
  });

  getProductById = asyncHandler(async (req: Request, res: Response) => {
    const product = await this.getByIdSvc.execute(req.params.id as string);
    return successResponse(res, 'Produk ditemukan', product);
  });

  createProduct = asyncHandler(async (req: Request, res: Response) => {
    if (!req.file) return res.status(400).json({ message: 'Image is required' });

    const product = await this.createSvc.execute({
      ...req.body,
      price: Number(req.body.price),
      stock: Number(req.body.stock),
      image: `/public/uploads/${req.file.filename}`
    });

    return successResponse(res, 'Produk dibuat', product, null, 201);
  });

  updateProduct = asyncHandler(async (req: Request, res: Response) => {
    const data: any = {
      ...req.body,
      price: req.body.price && Number(req.body.price),
      stock: req.body.stock && Number(req.body.stock)
    };

    if (req.file) {
      data.image = `/public/uploads/${req.file.filename}`;
    }

    const product = await this.updateSvc.execute(req.params.id as string, data);
    return successResponse(res, 'Produk diupdate', product);
  });

  deleteProduct = asyncHandler(async (req: Request, res: Response) => {
    const product = await this.deleteSvc.execute(req.params.id as string);
    return successResponse(res, 'Produk dihapus', product);
  });
}
