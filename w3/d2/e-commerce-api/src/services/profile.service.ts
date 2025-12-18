import prisma from "../prisma";

export const createProfile = async (userId: string, data: any) => {
  return prisma.profile.create({
    data: {
      ...data,
      userId,
    },
  });
};

export const getProfileByUserId = async (userId: string) => {
  return prisma.profile.findUnique({
    where: { userId },
  });
};

export const updateProfile = async (userId: string, data: any) => {
  return prisma.profile.update({
    where: { userId },
    data,
  });
};

export const deleteProfile = async (userId: string) => {
  return prisma.profile.delete({
    where: { userId },
  });
};
