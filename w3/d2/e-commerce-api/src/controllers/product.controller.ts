import type { Request, Response } from 'express';
import * as ProductService from '../services/product.service';
import { asyncHandler } from '../utils/async.handler';
import { successResponse } from '../utils/response';

/* =========================
   GET ALL (PAGINATION + SEARCH + SORT)
========================= */
export const getAllProducts = asyncHandler(async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const search = req.query.search as string ;
  const sortBy = req.query.sortBy as string ;
  const sortOrder = req.query.sortOrder as 'asc' | 'desc';

  const result = await ProductService.getAllProducts({
    page,
    limit,
    search,
    sortBy,
    sortOrder
  });

  const pagination = {
    page: result.currentPage,
    limit,
    total: result.totalItems,
    totalPages: result.totalPages
  };

  return successResponse(
    res,
    'Daftar produk berhasil diambil',
    result.products,
    pagination
  );
});

/* =========================
   GET BY ID
========================= */
export const getProductById = asyncHandler(async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const product = await ProductService.getProductById(id);
  return successResponse(res, 'Produk ditemukan', product);
});

/* =========================
   CREATE
========================= */
export const createProduct = asyncHandler(async (req: Request, res: Response) => {
  const file = req.file;
  if (!file) {
    return res.status(400).json({ message: 'Image is required' });
  }

  const product = await ProductService.createProduct({
    name: req.body.name,
    description: req.body.description,
    price: Number(req.body.price),
    stock: Number(req.body.stock),
    categoryId: String(req.body.categoryId),
    storeId: String(req.body.storeId),
    image: `/public/uploads/${file.filename}`
  });

  return successResponse(res, 'Produk berhasil ditambahkan', product, null, 201);
});

/* =========================
   UPDATE
========================= */
export const updateProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const file = req.file;

  const updateData: any = {
    name: req.body.name,
    description: req.body.description,
    price: req.body.price ? Number(req.body.price) : undefined,
    stock: req.body.stock ? Number(req.body.stock) : undefined,
    ...(req.body.categoryId && {
      category: { connect: { id: Number(req.body.categoryId) } }
    }),
    ...(req.body.storeId && {
      store: { connect: { id: Number(req.body.storeId) } }
    })
  };

  if (file) {
    updateData.image = `/public/uploads/${file.filename}`;
  }

  const product = await ProductService.updateProduct(id, updateData);
  return successResponse(res, 'Produk berhasil diupdate', product);
});

/* =========================
   DELETE (SOFT)
========================= */
export const deleteProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const product = await ProductService.deleteProduct(id);
  return successResponse(res, 'Produk berhasil dihapus', product);
});
