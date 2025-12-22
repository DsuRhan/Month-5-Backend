import prisma from '../prisma';
import type { Prisma } from '../generated/client';

export const findAll = (
  skip: number,
  take: number,
  where: Prisma.StoreWhereInput,
  orderBy: Prisma.StoreOrderByWithRelationInput
) => {
  return prisma.store.findMany({
    skip,
    take,
    where,
    orderBy,
    include: { products: true }
  });
};

export const countAll = (where: Prisma.StoreWhereInput) => {
  return prisma.store.count({ where });
};

export const findById = (id: string) => {
  return prisma.store.findFirst({
    where: { id, deletedAt: null },
    include: { products: true }
  });
};

export const create = (data: Prisma.StoreCreateInput) => {
  return prisma.store.create({ data });
};

export const update = (id: string, data: Prisma.StoreUpdateInput) => {
  return prisma.store.update({ where: { id }, data });
};

export const softDelete = (id: string) => {
  return prisma.store.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};
