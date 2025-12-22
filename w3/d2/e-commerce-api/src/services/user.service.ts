//src/services/user.service.ts
import * as UserRepo from "../repositories/user.repository";
import type { User } from "../generated/client";

/* =========================
   READ
========================= */

export const getAllUsers = async () => {
  return await UserRepo.findAll();
};

export const getUserById = async (id: string): Promise<User> => {
  const user = await UserRepo.findById(id);
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

/* =========================
   UPDATE
========================= */

export const updateUser = async (
  id: string,
  data: Partial<User>
): Promise<User> => {
  await getUserById(id);

  // prevent password updates here
  delete (data as any).password;

  return await UserRepo.update(id, data);
};

/* =========================
   DELETE (SOFT)
========================= */

export const deleteUser = async (id: string): Promise<User> => {
  await getUserById(id);

  return await UserRepo.softDelete(id);
};

/* =========================
   SEARCH
========================= */

export const searchUsers = async (
  name?: string,
  email?: string
): Promise<User[]> => {
  if (name && email) {
    return await UserRepo.searchByName(name);
  } else if (name) {
    return await UserRepo.searchByName(name);
  } else if (email) {
    return await UserRepo.searchByEmail(email);
  }
  return await UserRepo.findAll();
};