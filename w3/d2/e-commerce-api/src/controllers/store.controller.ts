//src/controllers/store.controller.ts
import type { Request, Response } from 'express';
import * as storeService  from '../services/store.service';
import { asyncHandler } from '../utils/async.handler';
import { successResponse } from '../utils/response';

export const getAllStores = asyncHandler(async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const search = req.query.search as string;
  const sortBy = req.query.sortBy as string;
  const sortOrder = (req.query.sortOrder as 'asc' | 'desc') || 'desc';

  const result = await storeService.findAllStores({
    page,
    limit,
    search,
    sortBy,
    sortOrder
  });

  const pagination = {
    page: result.currentPage,
    limit,
    total: result.totalItems,
    totalPages: result.totalPages
  };

  return successResponse(
    res,
    'Daftar store',
    result.stores,
    pagination
  );
});


export const getStoreById = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id!);
  const store = await storeService.getStoreById(id);
  return successResponse(res, 'Store ditemukan', store);
});

export const createStore = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const store = await storeService.createStore(userId, req.body);
    res.status(201).json(store);
  } catch (error) {
    res.status(500).json({ message: "Gagal membuat store" });
  }
};
export const updateStore = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id!);
  const store = await storeService.updateStore(id, req.body);
  return successResponse(res, 'Store berhasil diupdate', store);
});

export const deleteStore = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id!);
  const store = await storeService.deleteStore(id);
  return successResponse(res, 'Store berhasil dihapus', store);
}); 