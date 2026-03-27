const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware")

const accountController = require("../controllers/account.controller");



/**
 * Post /api/accounts
 * Create a new account for the authenticated user
 * Access: Private
 */

router.post("/", authMiddleware.authMiddleware, accountController.createAccountController);



module.exports = router;