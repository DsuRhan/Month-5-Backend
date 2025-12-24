import { asyncHandler } from "../utils/async.handler.js";
import { successResponse } from "../utils/response.js";
import { getAllProductsService, getProductByIdService, createProductService, updateProductService, deleteProductService, getProductStatsService } from "../services/product.service.js";
export class ProductController {
    getAllSvc;
    getByIdSvc;
    createSvc;
    updateSvc;
    deleteSvc;
    statsSvc;
    constructor(getAllSvc, getByIdSvc, createSvc, updateSvc, deleteSvc, statsSvc) {
        this.getAllSvc = getAllSvc;
        this.getByIdSvc = getByIdSvc;
        this.createSvc = createSvc;
        this.updateSvc = updateSvc;
        this.deleteSvc = deleteSvc;
        this.statsSvc = statsSvc;
    }
    getAllProducts = asyncHandler(async (req, res) => {
        const result = await this.getAllSvc.execute({
            page: Number(req.query.page) || 1,
            limit: Number(req.query.limit) || 10,
            search: req.query.search,
            sortBy: req.query.sortBy,
            sortOrder: req.query.sortOrder
        });
        return successResponse(res, "Daftar produk", result.products, {
            page: result.currentPage,
            limit: Number(req.query.limit) || 10,
            total: result.totalItems,
            totalPages: result.totalPages
        });
    });
    getStats = asyncHandler(async (_req, res) => {
        const stats = await this.statsSvc.execute();
        return successResponse(res, "Statistik produk", stats);
    });
    getProductById = asyncHandler(async (req, res) => {
        const product = await this.getByIdSvc.execute(req.params.id);
        return successResponse(res, "Produk ditemukan", product);
    });
    createProduct = asyncHandler(async (req, res) => {
        if (!req.file)
            return res.status(400).json({ message: "Image is required" });
        const product = await this.createSvc.execute({
            ...req.body,
            price: Number(req.body.price),
            stock: Number(req.body.stock),
            image: `/public/uploads/${req.file.filename}`
        });
        return successResponse(res, "Produk dibuat", product, null, 201);
    });
    updateProduct = asyncHandler(async (req, res) => {
        const data = {
            ...req.body,
            price: req.body.price && Number(req.body.price),
            stock: req.body.stock && Number(req.body.stock)
        };
        if (req.file) {
            data.image = `/public/uploads/${req.file.filename}`;
        }
        const product = await this.updateSvc.execute(req.params.id, data);
        return successResponse(res, "Produk diupdate", product);
    });
    deleteProduct = asyncHandler(async (req, res) => {
        const product = await this.deleteSvc.execute(req.params.id);
        return successResponse(res, "Produk dihapus", product);
    });
}
//# sourceMappingURL=product.controller.js.map
