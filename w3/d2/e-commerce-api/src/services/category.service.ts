//src/services/category.service.ts
import prisma from '../prisma';
import type { Category } from '../generated/client';

/* =========================
   PAGINATION + SEARCH
========================= */
interface FindAllCategoryParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export const findAllCategories = async (params: FindAllCategoryParams) => {
  const { page, limit, search, sortBy, sortOrder } = params;

  const skip = (page - 1) * limit;

  const whereClause: any = {
    deletedAt: null
  };

  if (search) {
    whereClause.name = {
      contains: search,
      mode: 'insensitive'
    };
  }

  const categories = await prisma.category.findMany({
    skip,
    take: limit,
    where: whereClause,
    orderBy: sortBy
      ? { [sortBy]: sortOrder || 'desc' }
      : { createdAt: 'desc' },
    include: {
      products: true
    }
  });

  const totalItems = await prisma.category.count({
    where: whereClause
  });

  return {
    categories,
    totalItems,
    totalPages: Math.ceil(totalItems / limit),
    currentPage: page
  };
};


export const getCategoryById = async (id: string): Promise<Category> => {
  const category = await prisma.category.findUnique({
    where: { id, deletedAt: null },
    include: {
      products: true // Sertakan produk terkait
    },
  });
  
  if (!category) {
    throw new Error('Category not found');
  }
  
  return category;
};

export const createCategory = async (data: { 
  name: string; 
  description?: string; 
}): Promise<Category> => {
  return await prisma.category.create({
    data: {
      name: data.name,
      description: data.description ?? null,
    },
  });
};

export const updateCategory = async (id: string, data: Partial<Category>): Promise<Category> => {
  await getCategoryById(id); // Cek existance

  return await prisma.category.update({
    where: { id },
    data,
  });
};

export const deleteCategory = async (id: string): Promise<Category> => {
  await getCategoryById(id); // Cek existance

  return await prisma.category.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};
