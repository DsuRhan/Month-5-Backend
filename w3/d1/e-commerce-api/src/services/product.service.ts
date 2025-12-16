import  prisma  from '../prisma';
import type { Product } from '../generated/client';

export const getAllProducts = async () => {
  return await prisma.product.findMany({
    include: {
      category: true // Sertakan data kategori
    },
    where: { deletedAt: null } // Hanya produk yang tidak dihapus
  });
};

export const getProductById = async (id: string): Promise<Product> => {
  const product = await prisma.product.findUnique({
    where: { 
      id, 
      deletedAt: null // Hanya produk yang tidak dihapus
    },
  });
  
  if (!product) {
    throw new Error('Product not found');
  }
  
  return product;
};

export const createProduct = async (data: { 
  name: string; 
  price: number; 
  stock: number;
  description?: string;
  categoryId?: string;
  storeId?: string; // NEW
}) => {
  return await prisma.product.create({
    data: {
      name: data.name,
      price: data.price,
      stock: data.stock,
      description: data.description ?? null,
      categoryId: data.categoryId ?? null,
      storeId: data.storeId ?? null,   // NEW
    },
    include: {
      store: true,        // supaya langsung tampil info store
      category: true      // optional, sesuai kebutuhan
    }
  });
};


export const updateProduct = async (id: string, data: Partial<Product>): Promise<Product> => {
  await getProductById(id); // Cek existance

  return await prisma.product.update({
    where: { id },
    data,
  });
};

export const deleteProduct = async (id: string): Promise<Product> => {
  await getProductById(id); // Cek existance

  return await prisma.product.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};

export const searchProducts = async (name?: string, maxPrice?: number): Promise<Product[]> => {
  let result = await getAllProducts();
  if (name) {
    result = result.filter(p => p.name.toLowerCase().includes(name.toLowerCase()));
  }
  if (maxPrice) {
    result = result.filter(p => p.price.toNumber() <= maxPrice);
  }
  return result;
};