// Load environment variables from .env file
require("dotenv").config();

// Import Express app instance from app.js
const app = require("./src/app");

// Import database connection function
const connectToDB = require("./src/config/db");

/**
 * Connect to Database
 *
 * This function establishes a connection to MongoDB
 * before starting the server.
 * Ensures the server only runs when DB is ready.
 */
connectToDB();

/**
 * Start Server
 *
 * The server listens on a specific port (default: 3000)
 * and waits for incoming client requests.
 */
app.listen(3000, () => {
    console.log("Server has been started on port 3000");
}); 

app.get("/", (req, res) => {
    res.send("Welcome to the Backend Server!");
});

