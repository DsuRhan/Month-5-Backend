//src/routes/store.route.ts
import { Router } from "express";
import { StoreController } from "../controllers/store.controller.js";
import { GetAllStoresService, GetStoreById, CreateStore, UpdateStore, DeleteStore } from "../services/store.service.js";
import { StoreRepository } from "../repositories/store.repository.js";
import { validate, getStoreByIdValidation, createStoreValidation } from "../middlewares/store.validation.js";
const router = Router();
const repo = new StoreRepository();
const controller = new StoreController(new GetAllStoresService(repo), new GetStoreById(repo), new CreateStore(repo), new UpdateStore(repo), new DeleteStore(repo));
router.get("/stores", controller.getAll);
router.get("/stores/:id", validate(getStoreByIdValidation), controller.getById);
router.post("/stores", validate(createStoreValidation), controller.create);
router.put("/stores/:id", validate(getStoreByIdValidation.concat(createStoreValidation)), controller.update);
router.delete("/stores/:id", validate(getStoreByIdValidation), controller.delete);
export default router;
//# sourceMappingURL=store.route.js.map
