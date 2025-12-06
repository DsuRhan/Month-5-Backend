import { body, param, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/api.error';


export const validate = (validations: ValidationChain[]) => {
return async (req: Request, res: Response, next: NextFunction) => {
await Promise.all(validations.map(validation => validation.run(req)));
const errors = validationResult(req);
if (errors.isEmpty()) return next();


const errorList = errors.array().map(err => ({
  field: err || 'unknown',
  message: err.msg
}));
throw new ApiError('Validasi gagal', 400, errorList);
};
};


export const createProductValidation = [
body('nama').trim().notEmpty().withMessage('Nama produk wajib diisi').isString().withMessage('Nama harus string').isLength({ min: 3 }).withMessage('Nama minimal 3 karakter'),
body('deskripsi').trim().notEmpty().withMessage('Deskripsi wajib diisi').isString().withMessage('Deskripsi harus string'),
body('harga').notEmpty().withMessage('Harga wajib diisi').isNumeric().withMessage('Harga harus angka').custom((v) => v > 0).withMessage('Harga harus lebih dari 0'),
body('stok').notEmpty().withMessage('Stok wajib diisi').isInt({ min: 0 }).withMessage('Stok harus bilangan bulat >= 0')
];


export const getProductByIdValidation = [
param('id').notEmpty().withMessage('ID wajib diisi').isInt({ gt: 0 }).withMessage('ID harus bilangan bulat positif')
];