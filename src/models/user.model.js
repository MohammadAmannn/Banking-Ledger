// importing mongoose to create user schema and model
const mongoose = require('mongoose');

// Import bcrypt for password hashing   
const bcrypt = require("bcryptjs");

/**
 * User Schema Definition
 *
 * This schema defines the structure of user documents
 * stored in the MongoDB database.
 */
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please Enter Your Name"] // Name is required
    },
    email: {
        type: String,
        required: [true, "Please Enter Your Email"], // Email is required
        unique: [true, "Email Is Already Registered"], // Must be unique
        trim: true, // Removes extra spaces
        lowercase: true, // Converts email to lowercase
        match: [/^[^@\s]+@[^@\s]+\.[^@\s]+$/, "Please Enter A Valid Email"] // Email validation
    },
    password: {
        type: String,
        required: [true, "Please Enter Your Password"], // Password is required
        minlength: [6, "Password Must Be At Least 6 Characters Long"], // Minimum length
        select: false // Prevents password from being returned in queries
    }
}, {
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

/**
 * Pre-save Hook (Middleware)
 *
 * This runs BEFORE saving a user to the database.
 * It hashes the password so that plain text passwords
 * are never stored in the database.
 */
userSchema.pre("save", async function () {

    // Only hash password if it is newly created or modified
    if (!this.isModified("password")) {
        return
    }

    // Hashed password using bcrypt with a salt round of 10 and store it in hashedPassword variable
    const hashedPassword = await bcrypt.hash(this.password, 10);

    // Replace plain password with hashed password 
    this.password = hashedPassword;

    return;


});

/**
 * Compare Password Method
 *
 * This method is used during login.
 * It compares the entered password with the hashed password stored in DB.
 *
 * @param {string} enteredPassword - Password entered by user
 * @returns {boolean} - true if passwords match, else false
 */
userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

/**
 * Create User Model
 *
 * "User" → collection name in MongoDB (will be converted to "users")
 */
const UserModel = mongoose.model("User", userSchema);

module.exports = UserModel;