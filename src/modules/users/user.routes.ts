import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { validationMiddleware } from "../../middlewares/validation.middleware";
import { userController } from "./user.controller";
import { updateMeSchema } from "./user.validation";

const router = Router();

router.get("/me", authMiddleware, userController.getMe);
router.patch("/me", authMiddleware, validationMiddleware(updateMeSchema), userController.updateMe);
router.delete("/me", authMiddleware, userController.deleteMe);

export const userRoutes = router;
