//src/controllers/store.controller.ts
import * as StoreService from '../services/store.service';
import { asyncHandler } from '../utils/async.handler';
import { successResponse } from '../utils/response';

export const getAllStores = asyncHandler(async (req: any, res: any) => {
  const result = await StoreService.getAllStores({
    page: Number(req.query.page) || 1,
    limit: Number(req.query.limit) || 10,
    search: req.query.search as string,
    sortBy: req.query.sortBy as string,
    sortOrder: req.query.sortOrder as any
  });

  return successResponse(res, 'Daftar store', result.stores, {
    page: result.currentPage,
    limit: Number(req.query.limit) || 10,
    total: result.totalItems,
    totalPages: result.totalPages
  });
});

export const getStoreById = asyncHandler(async (req: any, res: any) => {
  const store = await StoreService.getStoreById(req.params.id);
  return successResponse(res, 'Store ditemukan', store);
});

export const createStore = asyncHandler(async (req: any, res: any) => {
  const store = await StoreService.createStore(req.user!.id, req.body);
  return successResponse(res, 'Store dibuat', store, null, 201);
});

export const updateStore = asyncHandler(async (req: any, res: any) => {
  const store = await StoreService.updateStore(req.params.id, req.body);
  return successResponse(res, 'Store diupdate', store);
});

export const deleteStore = asyncHandler(async (req: any, res: any) => {
  const store = await StoreService.deleteStore(req.params.id);
  return successResponse(res, 'Store dihapus', store);
});
