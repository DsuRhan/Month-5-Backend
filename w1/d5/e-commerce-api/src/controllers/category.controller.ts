import { Request, Response } from 'express';
import { CategoryService } from '../services/category.service';
import { asyncHandler } from '../utils/async.handler';
import { successResponse } from '../utils/response';


export const getAllCategories = asyncHandler(async (req: Request, res: Response) => {
const cats = CategoryService.getAll();
return successResponse(res, 'Daftar kategori', cats);
});


export const getCategoryById = asyncHandler(async (req: Request, res: Response) => {
const id = Number(req.params.id);
const cat = CategoryService.getById(id);
return successResponse(res, 'Kategori ditemukan', cat);
});


export const createCategory = asyncHandler(async (req: Request, res: Response) => {
const { name, description } = req.body;
const cat = CategoryService.create({ name, description });
return successResponse(res, 'Kategori berhasil ditambahkan', cat, null, 201);
});


export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
const id = Number(req.params.id);
const cat = CategoryService.update(id, req.body);
return successResponse(res, 'Kategori berhasil diupdate', cat);
});


export const deleteCategory = asyncHandler(async (req: Request, res: Response) => {
const id = Number(req.params.id);
const cat = CategoryService.delete(id);
return successResponse(res, 'Kategori berhasil dihapus', cat);
});

