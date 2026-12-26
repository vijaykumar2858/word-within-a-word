// Responsibility: Map URL → controller
import { Router } from "express";
import { validate } from "../middleware/validate.js";
import { mainWordSchema, turnSchema } from "../validators/game.schemas.js";
import { checkMainWord, findTurn } from "../controllers/game.controller.js";

const router = Router();

// Route:Post /main-word/check
router.post("/main-word/check", validate(mainWordSchema), checkMainWord);

// Route:Post /turn/check
router.post("/turn/check", validate(turnSchema), findTurn);

export default router;
