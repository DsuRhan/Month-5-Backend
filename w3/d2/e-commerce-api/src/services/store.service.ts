//src/services/store.service.ts
import prisma from '../prisma';
import type { Store } from '../generated/client';

/* =========================
   PAGINATION + SEARCH
========================= */
interface FindAllStoreParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export const findAllStores = async (params: FindAllStoreParams) => {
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

  const stores = await prisma.store.findMany({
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

  const totalItems = await prisma.store.count({
    where: whereClause
  });

  return {
    stores,
    totalItems,
    totalPages: Math.ceil(totalItems / limit),
    currentPage: page
  };
};


export const getStoreById = async (id: string): Promise<Store> => {
  const store = await prisma.store.findUnique({
    where: { id, deletedAt: null },
    include: {
      products: true // Sertakan produk terkait
    },
  });
  
  if (!store) {
    throw new Error('Store not found');
  }
  
  return store;
};

export const createStore = async (
  userId: string,
  data: { name: string; description?: string }
) => {
  return prisma.store.create({
    data: {
      name: data.name,
      description: data.description ?? null,
      userId
    }
  });
};
export const updateStore = async (id: string, data: Partial<Store>): Promise<Store> => {
  await getStoreById(id); // Cek existance

  return await prisma.store.update({
    where: { id },
    data,
  });
};

export const deleteStore = async (id: string): Promise<Store> => {
  await getStoreById(id); // Cek existance

  return await prisma.store.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};
