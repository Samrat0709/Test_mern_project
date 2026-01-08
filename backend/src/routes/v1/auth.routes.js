import express from "express";
const router = express.Router();

import { register, login, me } from "../../controllers/auth.controller.js";
import { validateRegister, validateLogin } from "../../middleware/validate.js";
import { verifyToken } from "../../middleware/auth.middleware.js";

router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);
router.get("/me", verifyToken, me)

router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "User logged out successfully" });
});

export default router;
