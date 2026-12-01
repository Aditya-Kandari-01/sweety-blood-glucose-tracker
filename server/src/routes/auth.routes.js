import express from "express";

import {
  registerUser,
  loginUser,
  logoutUser,
} from "../controllers/auth.controller.js";

import {
  authenticateUser,
  checkSession,
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/me", checkSession, (req, res) => {
  res.status(200).json({
    success: true,
    message: req.user
      ? "You are authenticated!"
      : "No active session.",
    user: req.user,
  });
});

router.post("/logout", logoutUser);

export default router;