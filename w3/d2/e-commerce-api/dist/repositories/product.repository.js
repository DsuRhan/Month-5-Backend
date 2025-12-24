// src/repositories/product.repository.ts
import prisma from '../prisma';
export class ProductRepository {
    async findAll(skip, take, where, orderBy) {
        return prisma.product.findMany({
            skip,
            take,
            where,
            orderBy,
            include: { category: true, store: true }
        });
    }
    async countAll(where) {
        return prisma.product.count({ where });
    }
    async findById(id) {
        return prisma.product.findFirst({
            where: { id, deletedAt: null },
            include: { category: true, store: true }
        });
    }
    async create(data) {
        return prisma.product.create({ data });
    }
    async update(id, data) {
        return prisma.product.update({
            where: { id },
            data
        });
    }
    async softDelete(id) {
        return prisma.product.update({
            where: { id },
            data: { deletedAt: new Date() }
        });
    }
    /* ===== ADVANCED QUERY ===== */
    async getStatistics(categoryId) {
        return prisma.product.aggregate({
            where: {
                deletedAt: null,
                ...(categoryId && { categoryId })
            },
            _count: { id: true },
            _avg: { price: true },
            _min: { price: true },
            _max: { price: true },
            _sum: { stock: true }
        });
    }
    async getProductsByCategoryStats() {
        return prisma.product.groupBy({
            by: ['categoryId'],
            where: { deletedAt: null },
            _count: { id: true },
            _avg: { price: true }
        });
    }
    async getLowStockProducts(limit = 5) {
        return prisma.product.findMany({
            where: {
                deletedAt: null,
                stock: { lt: 10 }
            },
            orderBy: { stock: 'asc' },
            take: limit
        });
    }
}
//# sourceMappingURL=product.repository.js.map