const router = require("express")

const transcationRoutes = router.Router();

const authMiddleware = require("../middleware/auth.middleware")

// const transcationController = require("../controllers/transcation.controller");

/*
    * Transaction-related routes
    * Example: /api/transcations/send, /api/transcations/history
    * Post /api/transcations/
    * create a new transcation for the authenticated user
    */

transcationRoutes.post("/", authMiddleware.authMiddleware,);

 

module.exports = transcationRoutes; 