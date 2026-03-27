// ===============================
// 1. Import Required Modules
// ===============================

// Import Express framework (used to build backend server)
const express = require('express');

// Create an Express application instance
const app = express();

// Import middleware
const cookieParser = require("cookie-parser");

// Import route files (these handle different parts of your app)
const authRoutes = require("./routes/auth.routes");
const accountRoutes = require("./routes/accounts.routes");
const transcationRoutes = require("./routes/transcation.routes");


// ===============================
// 2. Middleware Configuration
// ===============================

/**
 * Middleware: Parse JSON Data
 *
 * This allows your server to understand JSON data
 * sent from frontend (like form data, API requests).
 *
 * Example:
 * req.body = { email: "test@gmail.com", password: "1234" }
 */
app.use(express.json());


/**
 * Middleware: Cookie Parser
 *
 * This reads cookies from incoming requests
 * and makes them available inside req.cookies
 *
 * Example:
 * req.cookies.token
 */
app.use(cookieParser());


/**
 * (Optional) Middleware: CORS
 *
 * Used when frontend (React) and backend are running
 * on different ports/domains.
 *
 * It allows communication between them.
 *
 * Example:
 * React → localhost:5173
 * Backend → localhost:3000
 */
// const cors = require("cors");
// app.use(cors({
//     origin: "http://localhost:5173",
//     credentials: true
// }));


// ===============================
// 3. Route Handling
// ===============================

/**
 * Route Middleware
 *
 * These lines tell Express:
 * "If request starts with this path, send it to that route file"
 */

// Authentication routes
// Example: /api/auth/register, /api/auth/login
app.use("/api/auth", authRoutes);

// Account-related routes
// Example: /api/accounts/create, /api/accounts/details
app.use("/api/accounts", accountRoutes);

// Transaction-related routes
// Example: /api/transcations/send, /api/transcations/history
app.use("/api/transcations", transcationRoutes);




// ===============================
// 4. Export App
// ===============================

/**
 * Export the app so it can be used in another file
 * (usually server.js where app.listen() is called)
 */
module.exports = app;