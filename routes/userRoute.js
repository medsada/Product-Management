import express from "express";
import validatorMiddleware from "../middlewares/validatorMiddleware.js";
import {
  registerValidator,
  loginValidator,
} from "../validators/userValidator.js";
import { userRegister, userLogin } from "../controllers/userController.js";

const router = express.Router();

router.post("/register", validatorMiddleware(registerValidator), userRegister);
router.post("/login", validatorMiddleware(loginValidator), userLogin);

export default router;
