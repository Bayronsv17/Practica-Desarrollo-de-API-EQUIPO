import { Router } from "express";
import * as LanguagesController from "../controllers/lang.controller.js";
import { apiKeyAuth } from "../utils/apiKeyAuth.js";
import { roleAuth } from "../utils/roleAuth.js";

const router = Router();

router.use(apiKeyAuth);

router.get("/", LanguagesController.findAll);
router.get("/:name", LanguagesController.findByName);

router.post("/", roleAuth('developer'), LanguagesController.addLang);
router.put("/:name", roleAuth('developer'), LanguagesController.updateLang);
router.delete("/:name", roleAuth('developer'), LanguagesController.deleteLang);

export default router;
