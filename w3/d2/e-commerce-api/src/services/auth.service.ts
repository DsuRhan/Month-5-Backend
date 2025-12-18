//src/services/auth.service.ts
import prisma from "../prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { User } from "../generated/client";

const JWT_SECRET = process.env.JWT_SECRET || "secret_kunci_rahasia";

/* =========================
   HELPER
========================= */
const getUserByEmail = async (email: string): Promise<User> => {
  const user = await prisma.user.findFirst({
    where: {
      email,
      deletedAt: null
    }
  });

  if (!user) {
    throw new Error("Email atau password salah");
  }

  return user;
};

/* =========================
   REGISTER
========================= */
export const register = async (data: {
  username: string;
  email: string;
  password: string;
  role?: string;
}) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      email: data.email,
      deletedAt: null
    }
  });

  if (existingUser) {
    throw new Error("Email sudah terdaftar");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await prisma.user.create({
    data: {
      username: data.username,
      email: data.email,
      password: hashedPassword,
      role: data.role ?? "USER"
    }
  });

  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

/* =========================
   LOGIN
========================= */
export const login = async (data: {
  email: string;
  password: string;
}) => {
  const user = await getUserByEmail(data.email);

  const isValid = await bcrypt.compare(data.password, user.password);
  if (!isValid) {
    throw new Error("Email atau password salah");
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

  const { password, ...userWithoutPassword } = user;

  return {
    user: userWithoutPassword,
    token
  };
};
