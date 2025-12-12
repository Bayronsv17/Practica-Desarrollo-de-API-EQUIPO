import { Router } from "express";
import * as AutosController from "../controllers/autos.controller.js";
import { apiKeyAuth } from "../utils/apiKeyAuth.js";
import { roleAuth } from "../utils/roleAuth.js";

const router = Router();

router.use(apiKeyAuth);

router.get("/", AutosController.findAll);
router.get("/:id", AutosController.findById);

// Protect write operations with 'developer' role
router.post("/", roleAuth('developer'), AutosController.addAuto);
router.put("/:id", roleAuth('developer'), AutosController.updateAuto);
router.delete("/:id", roleAuth('developer'), AutosController.deleteAuto);

export default router;
