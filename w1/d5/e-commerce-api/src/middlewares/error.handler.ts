import { Request, Response, NextFunction } from 'express';
import { errorResponse } from '../utils/response';
import { NODE_ENV } from '../utils/env';


export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
console.error('ERROR:', err?.message || err);


const statusCode = err?.status || (err?.message && String(err.message).toLowerCase().includes('tidak ditemukan') ? 404 : 400);
const message = err?.message || 'Terjadi kesalahan server';
const errors = err?.errors || (NODE_ENV === 'development' ? { stack: err?.stack } : null);


return errorResponse(res, message, statusCode, Array.isArray(errors) ? errors : (errors ? { stack: errors.stack || JSON.stringify(errors) } : null));
};