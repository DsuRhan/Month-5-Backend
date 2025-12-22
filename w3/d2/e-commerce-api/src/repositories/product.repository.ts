// src/repositories/product.repository.ts
import prisma from '../prisma';
import type { Prisma } from '../generated/client';

export const findAll = async (
  skip: number,
  take: number,
  where: Prisma.ProductWhereInput,
  orderBy: Prisma.ProductOrderByWithRelationInput
) => {
  return await prisma.product.findMany({
    skip,
    take,
    where,
    orderBy,
    include: {
      category: true,
      store: true
    }
  });
};

export const countAll = async (where: Prisma.ProductWhereInput) => {
  return await prisma.product.count({ where });
};

export const findById = async (id: string) => {
  return await prisma.product.findFirst({
    where: {
      id,
      deletedAt: null
    },
    include: {
      category: true,
      store: true
    }
  });
};

export const create = async (data: Prisma.ProductCreateInput) => {
  return await prisma.product.create({
    data,
    include: {
      category: true,
      store: true
    }
  });
};

export const update = async (
  id: string,
  data: Prisma.ProductUpdateInput
) => {
  return await prisma.product.update({
    where: { id },
    data,
    include: {
      category: true,
      store: true
    }
  });
};

export const softDelete = async (id: string) => {
  return await prisma.product.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};
