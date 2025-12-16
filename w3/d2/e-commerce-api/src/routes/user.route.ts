import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  searchUsers
} from "../controllers/user.controller";

const router = Router();

// User routes
router.get("/users", getAllUsers);
router.get("/users/search", searchUsers); // search harus sebelum :id
router.get("/users/:id", getUserById);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

export default router;
