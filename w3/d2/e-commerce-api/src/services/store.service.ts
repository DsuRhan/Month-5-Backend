//src/services/store.service.ts
import * as storeRepo from '../repositories/store.repository';
import type { Prisma, Store } from '../generated/client';

interface FindAllParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export const getAllStores = async (params: FindAllParams) => {
  const { page, limit, search, sortBy, sortOrder } = params;
  const skip = (page - 1) * limit;

  const where: Prisma.StoreWhereInput = { deletedAt: null };
  if (search) {
    where.name = { contains: search, mode: 'insensitive' };
  }

  const orderBy: any = sortBy
    ? { [sortBy]: sortOrder || 'desc' }
    : { createdAt: 'desc' };

  const stores = await storeRepo.findAll(skip, limit, where, orderBy);
  const totalItems = await storeRepo.countAll(where);

  return {
    stores,
    totalItems,
    totalPages: Math.ceil(totalItems / limit),
    currentPage: page
  };
};

export const getStoreById = async (id: string): Promise<Store> => {
  const store = await storeRepo.findById(id);
  if (!store) throw new Error('Store not found');
  return store;
};

export const createStore = async (userId: string, data: { name: string; description?: string }) => {
  return storeRepo.create({
    name: data.name,
    description: data.description ?? null,
    user: { connect: { id: userId } }
  });
};

export const updateStore = async (id: string, data: Prisma.StoreUpdateInput) => {
  await getStoreById(id);
  return storeRepo.update(id, data);
};

export const deleteStore = async (id: string) => {
  await getStoreById(id);
  return storeRepo.softDelete(id);
};
