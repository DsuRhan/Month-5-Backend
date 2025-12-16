import type { Request, Response } from 'express';
import * as userService  from '../services/user.service';
import { asyncHandler } from '../utils/async.handler';
import { successResponse } from '../utils/response';

export const getAllUsers = asyncHandler(async (_req: Request, res: Response) => {
  const users = await userService.getAllUsers();
  return successResponse(res, 'Daftar pengguna', users);
});

export const getUserById = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id!);
  const user = await userService.getUserById(id);
  return successResponse(res, 'Pengguna ditemukan', user);
});

export const createUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.createUser(req.body);
  return successResponse(res, 'Pengguna berhasil ditambahkan', user, null, 201);
});

export const updateUser = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id!);
  const user = await userService.updateUser(id, req.body);
  return successResponse(res, 'Pengguna berhasil diupdate', user);
});

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id!);
  const user = await userService.deleteUser(id);
  return successResponse(res, 'Pengguna berhasil dihapus', user);
});

export const searchUsers = asyncHandler(async (req: Request, res: Response) => {
  const { name } = req.query;
  const users = await userService.searchUsers(
    name as string, 
  );
  return successResponse(res, 'Hasil pencarian', users);
});