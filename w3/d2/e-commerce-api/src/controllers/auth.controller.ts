// src/controllers/auth.controller.ts
import type { Request, Response } from "express";
import { asyncHandler } from "../utils/async.handler";
import { successResponse } from "../utils/response";
import { RegisterService, LoginService } from "../services/auth.service";

export class AuthController {
  constructor(
    private registerSvc: RegisterService,
    private loginSvc: LoginService
  ) {}

  register = asyncHandler(async (req: Request, res: Response) => {
    const user = await this.registerSvc.execute(req.body);
    return successResponse(res, "Register berhasil", user, null, 201);
  });

  login = asyncHandler(async (req: Request, res: Response) => {
    const result = await this.loginSvc.execute(req.body);
    return successResponse(res, "Login berhasil", result);
  });
}
