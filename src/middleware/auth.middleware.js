// ===============================
// 1. Import Required Modules
// ===============================

// Import user model (to fetch user from database)
const userModel = require("../models/user.model");

// Import JWT library (used to verify token)
const jwt = require("jsonwebtoken");


// ===============================
// 2. Authentication Middleware
// ===============================

/**
 * authMiddleware
 *
 * This middleware is used to PROTECT routes.
 *
 * 👉 It checks whether the user is logged in or not
 * 👉 It verifies the JWT token
 * 👉 If valid → allows access
 * 👉 If invalid → blocks access
 *
 * Used in routes like:
 * router.get("/profile", authMiddleware, controller)
 */
async function authMiddleware(req, res, next) {

  /**
   * Step 1: Get Token
   *
   * Token can come from:
   * 1. Cookies → req.cookies.token
   * 2. Authorization Header → "Bearer TOKEN"
   */
  const token =
    req.cookies.token ||
    req.headers.authorization?.split(" ")[1];


  /**
   * Step 2: Check if Token Exists
   *
   * If no token → user is not logged in
   */
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: No token provided",
      status: "failed",
    });
  }

  try {

    /**
     * Step 3: Verify Token
     *
     * - jwt.verify() checks if token is valid
     * - It also decodes the data stored inside token
     *
     * Example decoded:
     * { userId: "123abc", iat: ..., exp: ... }
     */
    const decoded = jwt.verify(token, process.env.JWT_SECRET);


    /**
     * Step 4: Find User in Database
     *
     * Using userId from token to get full user data
     */
    const user = await userModel.findById(decoded.userId);


    /**
     * Step 5: Attach User to Request
     *
     * So next controllers can access:
     * req.user
     */
    req.user = user;


    /**
     * Step 6: Allow Request to Continue
     *
     * next() → moves to next middleware/controller
     */
    return next();

  } catch (error) {

    /**
     * Step 7: Handle Invalid Token
     *
     * If token is expired or tampered → error
     */
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid token",
      error: error.message,
    });
  }
}


// ===============================
// 3. Export Middleware
// ===============================
module.exports = {
  authMiddleware
};