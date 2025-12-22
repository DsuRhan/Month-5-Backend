//src/controllers/category.controller.ts
import * as CategoryService from '../services/category.service';
import { asyncHandler } from '../utils/async.handler';
import { successResponse } from '../utils/response';

export const getAllCategories = asyncHandler(async (req: any, res: any) => {
  const result = await CategoryService.getAllCategories({
    page: Number(req.query.page) || 1,
    limit: Number(req.query.limit) || 10,
    search: req.query.search as string,
    sortBy: req.query.sortBy as string,
    sortOrder: req.query.sortOrder as any
  });

  return successResponse(res, 'Daftar kategori', result.categories, {
    page: result.currentPage,
    limit: Number(req.query.limit) || 10,
    total: result.totalItems,
    totalPages: result.totalPages
  });
});

export const getCategoryById = asyncHandler(async (req: any, res: any) => {
  const category = await CategoryService.getCategoryById(req.params.id);
  return successResponse(res, 'Kategori ditemukan', category);
});

export const createCategory = asyncHandler(async (req: any, res: any) => {
  const category = await CategoryService.createCategory(req.body);
  return successResponse(res, 'Kategori berhasil ditambahkan', category, null, 201);
});

export const updateCategory = asyncHandler(async (req: any, res: any) => {
  const category = await CategoryService.updateCategory(req.params.id, req.body);
  return successResponse(res, 'Kategori berhasil diupdate', category);
});

export const deleteCategory = asyncHandler(async (req: any, res: any) => {
  const category = await CategoryService.deleteCategory(req.params.id);
  return successResponse(res, 'Kategori berhasil dihapus', category);
});