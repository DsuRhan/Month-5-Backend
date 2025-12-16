// src/services/transaction.service.ts
import prisma from '../prisma';
import type { Transaction } from '../generated/client';

/**
 * Ambil transaksi by ID + relasi lengkap
 */
export const getTransactionById = async (id: string): Promise<Transaction> => {
  const transaction = await prisma.transaction.findUnique({
    where: { id },
    include: {
      user: true,
      items: {
        include: {
          product: true,
        },
      },
    },
  });

  if (!transaction) {
    throw new Error('Transaction not found');
  }

  return transaction;
};


export const checkout = async (
  userId: string,
  items: { productId: string; quantity: number }[]
): Promise<Transaction> => {
  return await prisma.$transaction(async (tx) => {
    let total = 0;
    const transactionItemsData: {
      productId: string;
      quantity: number;
      priceAtTime: any;
    }[] = [];

    // Pastikan user ada
    const user = await tx.user.findUnique({
      where: { id: userId, deletedAt: null },
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Loop item checkout
    for (const item of items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        throw new Error(`Product ID ${item.productId} not found`);
      }

      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for product ${product.name}`);
      }

      const price = Number(product.price);
      total += price * item.quantity;

      transactionItemsData.push({
        productId: product.id,
        quantity: item.quantity,
        priceAtTime: product.price,
      });

      // Update stok
      await tx.product.update({
        where: { id: product.id },
        data: {
          stock: { decrement: item.quantity },
        },
      });
    }

    // Create Transaction + Items
    const transaction = await tx.transaction.create({
      data: {
        userId,
        total,
        items: {
          create: transactionItemsData,
        },
      },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    return transaction;
  });
};


export const getAllTransactions = async () => {
  return await prisma.transaction.findMany({
    where: { deletedAt: null },
    include: {
      user: true,
      items: {
        include: {
          product: true,
        },
      },
    },
  });
};
