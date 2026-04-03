const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { auth, adminOnly } = require("../middleware/auth");
const upload = require("../middleware/upload");

// Register
router.post("/register", authController.register);

// Login
router.post("/login", authController.login);

// Google OAuth
router.post("/google", authController.googleLogin);

// Get current user
router.get("/me", auth, authController.getCurrentUser);

// Update profile
router.put("/profile", auth, authController.updateProfile);

// Admin: Get all users
router.get("/admin/users", auth, adminOnly, authController.getAllUsers);

// Admin: Get user by ID
router.get("/admin/users/:userId", auth, adminOnly, authController.getUserById);

// Admin: Disable user account
router.put("/admin/users/:userId/disable", auth, adminOnly, authController.disableUser);

// Admin: Enable user account
router.put("/admin/users/:userId/enable", auth, adminOnly, authController.enableUser);

// Admin: Update user role
router.put("/admin/users/:userId/role", auth, adminOnly, authController.updateUserRole);

module.exports = router;
