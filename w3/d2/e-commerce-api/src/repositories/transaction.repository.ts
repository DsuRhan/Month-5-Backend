import prisma from '../prisma';

export const findById = (id: string) =>
  prisma.transaction.findUnique({
    where:{ id },
    include:{
      user:true,
      items:{ include:{ product:true } }
    }
  });

export const findAll = () =>
  prisma.transaction.findMany({
    where:{ deletedAt:null },
    include:{
      user:true,
      items:{ include:{ product:true } }
    }
  });
