// src/routes/user.route.ts
import { Router } from "express";
import { UserController } from "../controllers/user.controller.js";
import { UserRepository } from "../repositories/user.repository.js";
import { GetAllUsersService, GetUserByIdService, UpdateUserService, DeleteUserService, SearchUsersService } from "../services/user.service.js";
const router = Router();
// Dependency Injection
const userRepo = new UserRepository();
const getAllSvc = new GetAllUsersService(userRepo);
const getByIdSvc = new GetUserByIdService(userRepo);
const updateSvc = new UpdateUserService(userRepo);
const deleteSvc = new DeleteUserService(userRepo);
const searchSvc = new SearchUsersService(userRepo);
const userController = new UserController(getAllSvc, getByIdSvc, updateSvc, deleteSvc, searchSvc);
// Routes
router.get("/users", userController.getAllUsers);
router.get("/users/search", userController.searchUsers);
router.get("/users/:id", userController.getUserById);
router.put("/users/:id", userController.updateUser);
router.delete("/users/:id", userController.deleteUser);
export default router;
//# sourceMappingURL=user.route.js.map
