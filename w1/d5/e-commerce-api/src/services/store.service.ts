import  prisma  from '../prisma';
import type { Category, Store } from '../generated/client';

export const getAllStores = async (): Promise<Store[]> => {
  return await prisma.store.findMany();
};

export const getStoreById = async (id: number): Promise<Store> => {
  const store = await prisma.store.findUnique({
    where: { id },
  });
  
  if (!store) {
    throw new Error('Store not found');
  }
  
  return store;
};

export const createStore = async (data: { 
  name: string; 
  description?: string; 
}): Promise<Store> => {
  return await prisma.store.create({
    data: {
      name: data.name,
      description: data.description ?? null,
    },
  });
};

export const updateStore = async (id: number, data: Partial<Store>): Promise<Store> => {
  await getStoreById(id); // Cek existance

  return await prisma.store.update({
    where: { id },
    data,
  });
};

export const deleteStore = async (id: number): Promise<Store> => {
  await getStoreById(id); // Cek existance

  return await prisma.store.delete({
    where: { id },
  });
};

export const searchStores = async (name?: string): Promise<Store[]> => {
  let result = await getAllStores();
  if (name) {
    result = result.filter(p => p.name.toLowerCase().includes(name.toLowerCase()));
  }
  return result;
};