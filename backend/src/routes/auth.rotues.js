import express from "express";
import { registerUser, loginUser } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  loginValidation,
  registrationValidation,
} from "../validation/auth.validation.js";
const router = express.Router();

router.post("/register", validate(registrationValidation), registerUser);
router.post("/login", validate(loginValidation), loginUser);

export default router;
