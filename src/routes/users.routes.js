import { Router } from "express";
import * as UsersController from "../controllers/users.controller.js";
import { apiKeyAuth } from "../utils/apiKeyAuth.js";

const router = Router();

// Public registration
router.post("/", UsersController.addUser);

// Protected routes
router.use(apiKeyAuth);
router.get("/", UsersController.findAll);
router.get("/:id", UsersController.findById);
router.put("/:id", UsersController.updateUser);

export default router;
