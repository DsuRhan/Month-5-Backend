import { body, param, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { errorResponse } from '../utils/response';
import { ApiError } from '../utils/api.error';


export const validate = (validations: ValidationChain[]) => {
return async (req: Request, res: Response, next: NextFunction) => {
await Promise.all(validations.map(validation => validation.run(req)));
const errors = validationResult(req);
if (errors.isEmpty()) return next();


const errorList = errors.array().map(err => ({
  field: err || 'unknown',
  message: err.msg
}));// throw as ApiError is preferred so global error handler handles it
throw new ApiError('Validasi gagal', 400, errorList);
};
};


export const categoryCreateValidation = [
body('name').trim().notEmpty().withMessage('Nama kategori wajib diisi').isString().withMessage('Nama kategori harus string').isLength({ min: 2 }).withMessage('Nama kategori minimal 2 karakter'),
body('description').optional().isString().withMessage('Description harus string')
];


export const getCategoryByIdValidation = [
param('id').notEmpty().withMessage('ID wajib diisi').isInt({ gt: 0 }).withMessage('ID harus bilangan bulat positif')
];