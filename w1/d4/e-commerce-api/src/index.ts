// src/index.ts
import express, { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors';
import {
  body,
  param,
  query,
  validationResult,
  ValidationChain
} from 'express-validator';

dotenv.config();

// ----------------- Types & Interfaces -----------------
interface CustomRequest extends Request {
  startTime?: number;
}

interface Product {
  id: number;
  nama: string;
  deskripsi: string;
  harga: number;
}

interface Category {
  id: number;
  name: string;
  description?: string;
}

interface ApiResponse {
  success: boolean;
  message: string;
  data?: unknown;
  pagination?: {
    page: number;
    limit: number;
    total: number;
  };
  errors?: Array<{
    field: string;
    message: string;
  }> | { stack?: string };
}

// ----------------- In-memory data -----------------
let products: Product[] = [
  { id: 1, nama: "Laptop Gaming", deskripsi: "Intel i7, RTX 3060", harga: 15000000 },
  { id: 2, nama: "Keyboard Mekanikal", deskripsi: "Blue Switch, RGB", harga: 800000 },
  { id: 3, nama: "Mouse Wireless", deskripsi: "Ergonomic, Silent Click", harga: 300000 }
];

let categories: Category[] = [
  { id: 1, name: "Elektronik", description: "Perangkat elektronik umum" },
  { id: 2, name: "Aksesoris", description: "Aksesoris komputer dan lainnya" }
];

// ----------------- Custom Error Class -----------------
class ApiError extends Error {
  status?: number;
  errors?: any;
  constructor(message: string, status = 400, errors: any = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    if (errors) this.errors = errors;
  }
}

// ----------------- App & Middleware -----------------
const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Custom middleware: timing (buat semua request)
app.use((req: CustomRequest, res: Response, next: NextFunction) => {
  req.startTime = Date.now();
  // set a small default header, will update on finish
  res.setHeader('X-Unit', 'unit L_00-N47');
  next();
});

// Custom middleware: X-API-Key check (required)
app.use((req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey) {
    // Harus dilempar sebagai error agar global handler yang menangani
    throw new ApiError('Header X-API-Key wajib diisi untuk akses API!', 401, [
      { field: 'x-api-key', message: 'Header missing' }
    ]);
  }
  // Contoh validasi sederhana
  if (String(apiKey) !== process.env.API_KEY && String(apiKey) !== 'secret-api-key-123') {
    throw new ApiError('API Key tidak valid!', 403);
  }
  next();
});

// Middleware untuk menghitung durasi dan menambahkan X-Response-Time header
app.use((req: CustomRequest, res: Response, next: NextFunction) => {
  const start = Date.now();

  res.locals.startTime = start;

  next();
});

app.use((req, res, next) => {
  const duration = Date.now() - res.locals.startTime;
  res.setHeader("X-Response-Time", `${duration}ms`);
  next();
});


// ----------------- Helpers: successResponse / errorResponse -----------------
const successResponse = (
  res: Response,
  message: string,
  data: unknown = null,
  pagination: { page: number; limit: number; total: number } | null = null,
  statusCode: number = 200,
  req?: CustomRequest
) => {
  const response: ApiResponse = {
    success: true,
    message,
  };

  if (data !== null) response.data = data;
  if (pagination) response.pagination = pagination;

  // attach waktuProses in data if available
  if (req && req.startTime) {
    const waktuProses = Date.now() - req.startTime;
    // If data is object, we can attach waktuProses inside _meta
    if (typeof response.data === 'object' && response.data !== null) {
      (response.data as any)._meta = {
        ...(response.data as any)._meta,
        waktuProses: `${waktuProses}ms`
      };
    } else {
      response.data = { value: response.data, _meta: { waktuProses: `${waktuProses}ms` } };
    }
    // also set header
    res.setHeader('X-Response-Time', `${waktuProses}ms`);
  }

  res.status(statusCode).json(response);
};

const errorResponse = (
  res: Response,
  message: string,
  statusCode: number = 400,
  errors: Array<{ field: string; message: string }> | { stack?: string } | null = null
) => {
  const response: ApiResponse = {
    success: false,
    message
  };
  if (errors) response.errors = errors;
  return res.status(statusCode).json(response);
};

// ----------------- Validation utility -----------------
const validate = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map(v => v.run(req)));
    const errors = validationResult(req);
    if (errors.isEmpty()) return next();

    const errorList = errors.array().map(err => ({
      field: err.type === 'field' ? err : 'body',
      message: err.msg
    }));

    // throw sebagai ApiError agar global handler yang mengurus
    throw new ApiError('Validasi gagal', 400, errorList);
  };
};

// ----------------- Validation rules -----------------
const productCreateValidation = [
  body('nama').trim().notEmpty().withMessage('Nama produk wajib diisi').isString().withMessage('Nama harus string').isLength({ min: 3 }).withMessage('Nama minimal 3 karakter'),
  body('deskripsi').trim().notEmpty().withMessage('Deskripsi wajib diisi').isString().withMessage('Deskripsi harus string'),
  body('harga').notEmpty().withMessage('Harga wajib diisi').isNumeric().withMessage('Harga harus angka').custom((v) => v > 0).withMessage('Harga harus lebih dari 0')
];

const getProductByIdValidation = [
  param('id').notEmpty().withMessage('ID wajib diisi').isInt({ gt: 0 }).withMessage('ID harus bilangan bulat positif')
];

const categoryCreateValidation = [
  body('name').trim().notEmpty().withMessage('Nama kategori wajib diisi').isString().withMessage('Nama kategori harus string').isLength({ min: 2 }).withMessage('Nama kategori minimal 2 karakter'),
  body('description').optional().isString().withMessage('Description harus string')
];

const getCategoryByIdValidation = [
  param('id').notEmpty().withMessage('ID wajib diisi').isInt({ gt: 0 }).withMessage('ID harus bilangan bulat positif')
];

// ----------------- Async handler -----------------
const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// ----------------- Routes -----------------

app.get('/', (req: CustomRequest, res: Response) => {
  // Basic health check, show waktuProses
  successResponse(res, 'API E-Commerce – Health OK', { hari: 4, status: 'Server hidup!' }, null, 200, req);
});

// -------- Product routes --------
app.get('/api/products', (req: CustomRequest, res: Response) => {
  successResponse(res, 'Daftar produk', { products }, null, 200, req);
});

app.get('/api/products/:id', validate(getProductByIdValidation), (req: CustomRequest, res: Response) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) {
    throw new ApiError(`Produk dengan ID ${id} tidak ditemukan`, 404);
  }
  successResponse(res, 'Produk ditemukan', { product }, null, 200, req);
});

app.post('/api/products', validate(productCreateValidation), (req: CustomRequest, res: Response) => {
  const { nama, deskripsi, harga } = req.body;
  const newProduct: Product = {
    id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
    nama,
    deskripsi,
    harga: Number(harga)
  };
  products.push(newProduct);
  successResponse(res, 'Produk berhasil ditambahkan', { product: newProduct }, null, 201, req);
});

app.put('/api/products/:id', validate(getProductByIdValidation), (req: CustomRequest, res: Response) => {
  const id = Number(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) throw new ApiError(`Produk dengan ID ${id} tidak ditemukan`, 404);

  const incoming = req.body;
  // minimal validation: jika ada field, pastikan tipe sesuai (optional)
  if (incoming.nama && typeof incoming.nama !== 'string') throw new ApiError('Field nama harus string', 400);
  if (incoming.deskripsi && typeof incoming.deskripsi !== 'string') throw new ApiError('Field deskripsi harus string', 400);
  if (incoming.harga && isNaN(Number(incoming.harga))) throw new ApiError('Field harga harus angka', 400);

  products[index] = { ...products[index], ...incoming, harga: incoming.harga ? Number(incoming.harga) : products[index].harga };
  successResponse(res, 'Produk berhasil diupdate', { product: products[index] }, null, 200, req);
});

app.delete('/api/products/:id', validate(getProductByIdValidation), (req: CustomRequest, res: Response) => {
  const id = Number(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) throw new ApiError(`Produk dengan ID ${id} tidak ditemukan`, 404);
  const deleted = products.splice(index, 1)[0];
  successResponse(res, 'Produk berhasil dihapus', { product: deleted }, null, 200, req);
});

// -------- Category routes --------
app.get('/api/categories', (req: CustomRequest, res: Response) => {
  successResponse(res, 'Daftar kategori', { categories }, null, 200, req);
});

app.get('/api/categories/:id', validate(getCategoryByIdValidation), (req: CustomRequest, res: Response) => {
  const id = Number(req.params.id);
  const cat = categories.find(c => c.id === id);
  if (!cat) throw new ApiError(`Kategori dengan ID ${id} tidak ditemukan`, 404);
  successResponse(res, 'Kategori ditemukan', { category: cat }, null, 200, req);
});

app.post('/api/categories', validate(categoryCreateValidation), (req: CustomRequest, res: Response) => {
  const { name, description } = req.body;
  const newCat: Category = {
    id: categories.length ? Math.max(...categories.map(c => c.id)) + 1 : 1,
    name,
    description
  };
  categories.push(newCat);
  successResponse(res, 'Kategori berhasil ditambahkan', { category: newCat }, null, 201, req);
});

app.put('/api/categories/:id', validate(getCategoryByIdValidation.concat(categoryCreateValidation.map(v => v))), (req: CustomRequest, res: Response) => {
  const id = Number(req.params.id);
  const idx = categories.findIndex(c => c.id === id);
  if (idx === -1) throw new ApiError(`Kategori dengan ID ${id} tidak ditemukan`, 404);

  const incoming = req.body;
  if (incoming.name && typeof incoming.name !== 'string') throw new ApiError('Field name harus string', 400);
  if (incoming.description && typeof incoming.description !== 'string') throw new ApiError('Field description harus string', 400);

  categories[idx] = { ...categories[idx], ...incoming };
  successResponse(res, 'Kategori berhasil diupdate', { category: categories[idx] }, null, 200, req);
});

app.delete('/api/categories/:id', validate(getCategoryByIdValidation), (req: CustomRequest, res: Response) => {
  const id = Number(req.params.id);
  const idx = categories.findIndex(c => c.id === id);
  if (idx === -1) throw new ApiError(`Kategori dengan ID ${id} tidak ditemukan`, 404);
  const deleted = categories.splice(idx, 1)[0];
  successResponse(res, 'Kategori berhasil dihapus', { category: deleted }, null, 200, req);
});

// -------- Extra routes requested --------
// Intentional error test
app.get('/api/error-test', (req: Request, res: Response) => {
  throw new Error('Intentional error from /api/error-test');
});

// Async test using asyncHandler
app.get('/api/async-test', asyncHandler(async (req: CustomRequest, res: Response) => {
  // Simulate async work
  await new Promise(resolve => setTimeout(resolve, 120));
  successResponse(res, 'Async test sukses', null, null, 200, req);
}));

// Example of route that intentionally returns validation error via throw
app.get('/api/throw-validation', (req: Request) => {
  throw new ApiError('Contoh validasi error', 422, [{ field: 'example', message: 'Ini contoh' }]);
});

// 404 handler — should throw error to be caught by global handler
app.use((req: Request, res: Response) => {
  throw new Error(`Route ${req.originalUrl} tidak ada di API E-Commerce`);
});

// ----------------- Global Error Handler -----------------
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  // logging minimal
  console.error('ERROR:', err?.message || err);

  // Determine status
  let statusCode = 400;
  let message = err?.message || 'Terjadi kesalahan server';
  let errors: any = null;

  if (err instanceof ApiError) {
    statusCode = err.status || 400;
    errors = err.errors || null;
  } else {
    // heuristic: jika pesan mengandung 'tidak ditemukan' -> 404
    if (typeof message === 'string' && message.toLowerCase().includes('tidak ditemukan')) statusCode = 404;
    if (err?.status) statusCode = err.status;
    if (err?.errors) errors = err.errors;
  }

  // In development, include stack
  if (process.env.NODE_ENV === 'development') {
    errors = { ...(errors || {}), stack: err?.stack };
  }

  // Use errorResponse helper to keep consistent format
  if (errors) {
    // if errors is array use it directly, else it might be object
    return errorResponse(res, message, statusCode, Array.isArray(errors) ? errors : (errors.stack ? { stack: errors.stack } : [{ field: 'error', message: JSON.stringify(errors) }]));
  } else {
    return errorResponse(res, message, statusCode);
  }
});

// ----------------- Start server -----------------
app.listen(PORT, () => {
  console.log(`Server E-Commerce berjalan di http://localhost:${PORT}`);
  console.log(`Gunakan header: X-API-Key: <your-key>`);
});
