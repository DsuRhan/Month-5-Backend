import  prisma  from '../prisma';
import type { Store } from '../generated/client';

export const getAllStores = async (): Promise<Store[]> => {
  return await prisma.store.findMany({
    include: {
      products: true // Sertakan produk terkait
    },
    where: { deletedAt: null }
  });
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

export const searchStores = async (name?: string): Promise<Store[]> => {
  let result = await getAllStores();
  if (name) {
    result = result.filter(p => p.name.toLowerCase().includes(name.toLowerCase()));
  }
  return result;
};