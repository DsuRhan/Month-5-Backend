//src/controllers/auth.controller.ts
import type { Request, Response } from "express";
import * as AuthService from "../services/auth.service";
import { asyncHandler } from "../utils/async.handler";
import { successResponse } from "../utils/response";

/* =========================
   REGISTER
========================= */
export const register = asyncHandler(async (req: Request, res: Response) => {
  const user = await AuthService.register({
    username: req.body.username,
    email: req.body.email,
    password: req.body.password,
    role: req.body.role
  });

  return successResponse(
    res,
    "Register berhasil",
    user,
    null,
    201
  );
});

/* =========================
   LOGIN
========================= */
export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await AuthService.login({
    email: req.body.email,
    password: req.body.password
  });

  return successResponse(
    res,
    "Login berhasil",
    result
  );
});
