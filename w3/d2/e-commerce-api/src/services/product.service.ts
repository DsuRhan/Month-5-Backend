//service
import * as productRepo from '../repositories/product.repository';
import type { Product, Prisma } from '../generated/client';

interface FindAllParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/* =========================
   GET ALL (PAGINATION + SEARCH + SORT)
========================= */
export const getAllProducts = async (params: FindAllParams) => {
  const { page, limit, search, sortBy, sortOrder } = params;
  const skip = (page - 1) * limit;

  const whereClause: Prisma.ProductWhereInput = {
    deletedAt: null
  };

  if (search) {
    whereClause.name = {
      contains: search,
      mode: 'insensitive'
    };
  }

  const orderBy: any = sortBy
    ? { [sortBy]: sortOrder || 'desc' }
    : { createdAt: 'desc' };

  const products = await productRepo.findAll(
    skip,
    limit,
    whereClause,
    orderBy
  );

  const totalItems = await productRepo.countAll(whereClause);

  return {
    products,
    totalItems,
    totalPages: Math.ceil(totalItems / limit),
    currentPage: page
  };
};

/* =========================
   GET BY ID
========================= */
export const getProductById = async (id: string): Promise<Product> => {
  const product = await productRepo.findById(id);

  if (!product) {
    throw new Error('Product not found');
  }

  return product;
};

/* =========================
   CREATE
========================= */
export const createProduct = async (data: {
  name: string;
  price: number;
  stock: number;
  description?: string;
  categoryId: string;
  storeId?: string;
  image: string;
}): Promise<Product> => {

  const createData: Prisma.ProductCreateInput = {
    name: data.name,
    description: data.description ?? null,
    price: data.price,
    stock: data.stock,
    image: data.image,
    category: {
      connect: { id: data.categoryId }
    },
    ...(data.storeId && {
      store: { connect: { id: data.storeId } }
    })
  };

  return await productRepo.create(createData);
};

/* =========================
   UPDATE
========================= */
export const updateProduct = async (
  id: string,
  data: Prisma.ProductUpdateInput
): Promise<Product> => {
  await getProductById(id);
  return await productRepo.update(id, data);
};

/* =========================
   DELETE (SOFT)
========================= */
export const deleteProduct = async (id: string): Promise<Product> => {
  await getProductById(id);
  return await productRepo.softDelete(id);
};
