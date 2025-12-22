import prisma from '../prisma';

export const create = (userId: string, data: any) =>
  prisma.profile.create({ data:{ ...data, userId }});

export const findByUserId = (userId: string) =>
  prisma.profile.findUnique({ where:{ userId }});

export const update = (userId: string, data: any) =>
  prisma.profile.update({ where:{ userId }, data });

export const remove = (userId: string) =>
  prisma.profile.delete({ where:{ userId }});
