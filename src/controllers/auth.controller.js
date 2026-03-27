// Importing UserModel to interact with the users collection in MongoDB
const UserModel = require("../models/user.model");
// Importing jsonwebtoken to generate JWT tokens for authentication
const jwt = require("jsonwebtoken");

const emailService = require("../services/Email.service");

// Function to handle user registration

/**
 * @function UserregisterController
 * @route   POST /api/auth/register
 * @desc    Handle user registration logic
 * @access  Public
 */

async function UserregisterController(req, res) {
    try {
        // Extract user details from request body
        const { name, email, password } = req.body;

        /**
         * Check if user already exists
         */
        const isExistingUser = await UserModel.findOne({ email });

        if (isExistingUser) {
            return res.status(422).json({
                success: false,
                message: "Email is already registered",
                status: "failed"
            });
        }

        /**
         * Create new user in database
         * Password will be hashed automatically (pre-save hook)
         */
        const newUser = await UserModel.create({
            name,
            email,
            password
        });

        /**
         * Generate JWT Token
         *
         * Token contains user ID and is used for authentication
         * 
        //WHY JWT?
            * 1. Stateless Authentication: No need to store session data on the server.
            * 2. Scalability: Works well in distributed systems and microservices.
            * 3. Security: Can be signed and encrypted to protect data integrity and confidentiality.
         */
        const token = jwt.sign(
            { userId: newUser._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        /**
         * Set token in cookie
         * WHY?
         * 1. Security: HttpOnly cookies cannot be accessed via JavaScript, reducing XSS attack risks.
         * 2. Convenience: Automatically sent with every request to the server, simplifying authentication.
         * 3. SameSite: Helps prevent CSRF attacks by controlling when cookies are sent with cross-site requests.
         * 
         */
        res.cookie("token", token, {
            httpOnly: true, // Cannot be accessed via JS (security)
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        /**
         * Send response to client
         */
         res.status(201).json({
            success: true,
            message: "User registered successfully",
            status: "success",
            token,
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

        // Send registration email to the new user
        await emailService.sendRegistrationEmail(newUser.email, newUser.name);

    } catch (error) {
        /**
         * Handle unexpected errors
         */
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
}



// Function to handle user login 

/**
 * @function UserLoginController
 * @route   POST /api/auth/login
 * @desc    Handle user login logic
 * @access  Public
 */

async function UserLoginController(req, res) {
    try {
        const { email, password } = req.body;

        // Check if user exists
        const user = await UserModel.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
                status: "failed"
            });
        }

        // Compare password
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
                status: "failed"
            });
        }

        // Generate token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        // Set cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        // Send response
        return res.status(200).json({
            success: true,
            message: "User logged in successfully",
            status: "success",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
}
module.exports = { UserregisterController, UserLoginController }; 