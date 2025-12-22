//src/services/profile.service.ts
import * as ProfileRepo from "../repositories/profile.repository";

export const createProfile = async (userId: string, data: any) => {
  return await ProfileRepo.create(userId, data);
};

export const getProfileByUserId = async (userId: string) => {
  return await ProfileRepo.findByUserId(userId);
};

export const updateProfile = async (userId: string, data: any) => {
  return await ProfileRepo.update(userId, data);
};

export const deleteProfile = async (userId: string) => {
  return await ProfileRepo.remove(userId);
};