import prisma from '../prisma';
import type { Profile } from '../generated/client';

/* =========================
   GET PROFILE BY USER ID
========================= */
export const getProfileByUserId = async (
  userId: string
): Promise<Profile> => {
  const profile = await prisma.profile.findUnique({
    where: { userId }
  });

  if (!profile) {
    throw new Error('Profile not found');
  }

  return profile;
};

/* =========================
   GET PROFILE BY ID
========================= */
export const getProfileById = async (
  id: string
): Promise<Profile> => {
  const profile = await prisma.profile.findUnique({
    where: { id }
  });

  if (!profile) {
    throw new Error('Profile not found');
  }

  return profile;
};

/* =========================
   CREATE PROFILE
========================= */
export const createProfile = async (data: {
  userId: string;
  name: string;
  gender: string;
  address: string;
  image?: string;
}): Promise<Profile> => {
  return await prisma.profile.create({
    data: {
      userId: data.userId,
      name: data.name,
      gender: data.gender,
      address: data.address,
      image: data.image ?? null
    }
  });
};

/* =========================
   UPDATE PROFILE
========================= */
export const updateProfile = async (
  userId: string,
  data: Partial<Profile>
): Promise<Profile> => {
  await getProfileByUserId(userId);

  return await prisma.profile.update({
    where: { userId },
    data
  });
};

/* =========================
   DELETE PROFILE (HARD DELETE)
========================= */
export const deleteProfile = async (
  userId: string
): Promise<Profile> => {
  await getProfileByUserId(userId);

  return await prisma.profile.delete({
    where: { userId }
  });
};
