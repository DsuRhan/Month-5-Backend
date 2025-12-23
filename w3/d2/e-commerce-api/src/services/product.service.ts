import type { Prisma } from '../generated/client';
import { ProductRepository } from '../repositories/product.repository';

interface FindAllParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/* ======================
   GET ALL PRODUCTS
====================== */
export class GetAllProductsService {
  constructor(private repo: ProductRepository) {}

  async execute(params: FindAllParams) {
    const { page, limit, search, sortBy, sortOrder } = params;
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {
      deletedAt: null,
      ...(search && {
        name: { contains: search, mode: 'insensitive' }
      })
    };

    const orderBy: any = sortBy
      ? { [sortBy]: sortOrder || 'desc' }
      : { createdAt: 'desc' };

    const products = await this.repo.findAll(skip, limit, where, orderBy);
    const totalItems = await this.repo.countAll(where);

    return {
      products,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
      currentPage: page
    };
  }
}

/* ======================
   GET PRODUCT BY ID
====================== */
export class GetProductByIdService {
  constructor(private repo: ProductRepository) {}

  async execute(id: string) {
    const product = await this.repo.findById(id);
    if (!product) throw new Error('Product not found');
    return product;
  }
}

/* ======================
   CREATE PRODUCT
====================== */
export class CreateProductService {
  constructor(private repo: ProductRepository) {}

  async execute(data: {
    name: string;
    price: number;
    stock: number;
    description?: string;
    categoryId: string;
    storeId?: string;
    image: string;
  }) {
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

    return this.repo.create(createData);
  }
}

/* ======================
   UPDATE PRODUCT
====================== */
export class UpdateProductService {
  constructor(private repo: ProductRepository) {}

  async execute(id: string, data: Prisma.ProductUpdateInput) {
    const exists = await this.repo.findById(id);
    if (!exists) throw new Error('Product not found');
    return this.repo.update(id, data);
  }
}

/* ======================
   DELETE PRODUCT (SOFT)
====================== */
export class DeleteProductService {
  constructor(private repo: ProductRepository) {}

  async execute(id: string) {
    const exists = await this.repo.findById(id);
    if (!exists) throw new Error('Product not found');
    return this.repo.softDelete(id);
  }
}
