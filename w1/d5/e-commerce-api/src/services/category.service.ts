import  prisma  from '../prisma';
import type { Category } from '../generated/client';

export const getAllCategories = async (): Promise<Category[]> => {
  return await prisma.category.findMany({
    include: {
      products: true // Sertakan produk terkait
    },
    where: { deletedAt: null }
  });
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

export const searchCategories = async (name?: string): Promise<Category[]> => {
  let result = await getAllCategories();
  if (name) {
    result = result.filter(p => p.name.toLowerCase().includes(name.toLowerCase()));
  }
  return result;
};