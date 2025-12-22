import prisma from '../prisma';
import type { Prisma } from '../generated/client';

export const findAll = () =>
  prisma.user.findMany({ where:{ deletedAt:null }, include:{ transactions:true }});

export const findById = (id: string) =>
  prisma.user.findFirst({ where:{ id, deletedAt:null }});

export const update = (id: string, data: Prisma.UserUpdateInput) =>
  prisma.user.update({ where:{ id }, data });

export const softDelete = (id: string) =>
  prisma.user.update({ where:{ id }, data:{ deletedAt:new Date() }});

export const searchByName = (name: string) =>
  prisma.user.findMany({
    where: {
      name: { contains: name, mode: "insensitive" },
      deletedAt: null,
    },
  });

export const searchByEmail = (email: string) =>
  prisma.user.findMany({
    where: {
      email: { contains: email, mode: "insensitive" },
      deletedAt: null,
    },
  });