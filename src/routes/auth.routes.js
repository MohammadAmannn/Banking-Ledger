const express = require('express');

// Create router instance
const router = express.Router();

// Import controller for handling authentication logic
const authController = require("../controllers/auth.controller");

//Creating register route API for user registration

/**
 * @route   POST /api/auth/register
 * @desc    Handle user registration
 * @access  Public
 *
 * This route receives user registration data from the client,
 * processes it using the controller, and returns a response.
 */
router.post("/register", authController.UserregisterController); // This line defines a POST route for user registration, which calls the UserregisterController function from the authController when a request is made to /api/auth/register.

//Creating login route APi for user login

/**
 * @route   POST /api/auth/login
 * @desc    Handle user login
 * @access  Public
 */
router.post("/login", authController.UserLoginController);
module.exports = router; 