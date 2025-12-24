//src/routes/transaction.route.ts
import { Router } from "express";
import { checkout, getDetail } from "../controllers/transaction.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
const router = Router();
// Transaction routes
router.post("/transactions/checkout", authenticate, checkout);
router.get("/transactions/:id", authenticate, getDetail);
export default router;
//# sourceMappingURL=transaction.route.js.map
