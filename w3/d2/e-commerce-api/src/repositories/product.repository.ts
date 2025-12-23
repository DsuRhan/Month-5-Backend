import prisma from '../prisma';
import type { Prisma } from '../generated/client';

export class ProductRepository {
  findAll(
    skip: number,
    take: number,
    where: Prisma.ProductWhereInput,
    orderBy: Prisma.ProductOrderByWithRelationInput
  ) {
    return prisma.product.findMany({
      skip,
      take,
      where,
      orderBy,
      include: {
        category: true,
        store: true
      }
    });
  }

  countAll(where: Prisma.ProductWhereInput) {
    return prisma.product.count({ where });
  }

  findById(id: string) {
    return prisma.product.findFirst({
      where: { id, deletedAt: null },
      include: {
        category: true,
        store: true
      }
    });
  }

  create(data: Prisma.ProductCreateInput) {
    return prisma.product.create({
      data,
      include: {
        category: true,
        store: true
      }
    });
  }

  update(id: string, data: Prisma.ProductUpdateInput) {
    return prisma.product.update({
      where: { id },
      data,
      include: {
        category: true,
        store: true
      }
    });
  }

  softDelete(id: string) {
    return prisma.product.update({
      where: { id },
      data: { deletedAt: new Date() }
    });
  }
}
