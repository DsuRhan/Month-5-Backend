import prisma from '../prisma';
import type { Prisma } from '../generated/client';

export const findAll = (skip:number,take:number,where:Prisma.CategoryWhereInput,orderBy:any) =>
  prisma.category.findMany({ skip, take, where, orderBy, include:{ products:true }});

export const countAll = (where: Prisma.CategoryWhereInput) =>
  prisma.category.count({ where });

export const findById = (id: string) =>
  prisma.category.findFirst({ where:{ id, deletedAt:null }, include:{ products:true }});

export const create = (data: Prisma.CategoryCreateInput) =>
  prisma.category.create({ data });

export const update = (id: string, data: Prisma.CategoryUpdateInput) =>
  prisma.category.update({ where:{ id }, data });

export const softDelete = (id: string) =>
  prisma.category.update({ where:{ id }, data:{ deletedAt:new Date() }});
