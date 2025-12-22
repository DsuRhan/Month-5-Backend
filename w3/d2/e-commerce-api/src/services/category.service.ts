//src/services/category.service.ts
import * as categoryRepo from '../repositories/category.repository';
import type { Prisma, Category } from '../generated/client';

interface FindAllParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export const getAllCategories = async (params: FindAllParams) => {
  const { page, limit, search, sortBy, sortOrder } = params;
  const skip = (page - 1) * limit;

  const where: Prisma.CategoryWhereInput = { deletedAt: null };
  if (search) {
    where.name = { contains: search, mode: 'insensitive' };
  }

  const orderBy: any = sortBy
    ? { [sortBy]: sortOrder || 'desc' }
    : { createdAt: 'desc' };

  const categories = await categoryRepo.findAll(skip, limit, where, orderBy);
  const totalItems = await categoryRepo.countAll(where);

  return {
    categories,
    totalItems,
    totalPages: Math.ceil(totalItems / limit),
    currentPage: page
  };
};

export const getCategoryById = async (id: string): Promise<Category> => {
  const category = await categoryRepo.findById(id);
  if (!category) throw new Error('Category not found');
  return category;
};

export const createCategory = async (data: { name: string;}) => {
  return categoryRepo.create({
    name: data.name,
  }); 
};

export const updateCategory = async (id: string, data: Prisma.CategoryUpdateInput) => {
  await getCategoryById(id);
  return categoryRepo.update(id, data);
};

export const deleteCategory = async (id: string) => {
  await getCategoryById(id);
  return categoryRepo.softDelete(id);
};
