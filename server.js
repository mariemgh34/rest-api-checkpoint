
// Import the required packages
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Import the User model
const User = require("./models/user");

// Load environment variables from config/.env
dotenv.config({ path: "./config/.env" });

// Create an Express application
const app = express();

// Middleware to read JSON data from requests
app.use(express.json());

// Get the port from the environment variables
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((error) => console.log("MongoDB connection error:", error));



// 1. GET: Get all users


app.get("/users", async (req, res) => {
  try {
    // Find all users in the database
    const users = await User.find();

    // Return all users
    res.status(200).json(users);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. POST: Add a new user
app.post("/users", async (req, res) => {
  try {
    // Create a new user using the request body
    const newUser = new User(req.body);

    // Save the new user in MongoDB
    const savedUser = await newUser.save();

    // Return the created user
    res.status(201).json(savedUser);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
// 3. PUT: Update a user by ID
app.put("/users/:id", async (req, res) => {
  try {
    // Find the user by ID and update their information
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    // Check if the user exists
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Return the updated user
    res.status(200).json(updatedUser);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});



// 4. DELETE: Remove a user by ID
app.delete("/users/:id", async (req, res) => {
  try {
    // Find the user by ID and delete them
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    // Check if the user exists
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Return a success message
    res.status(200).json({
      message: "User deleted successfully",
      user: deletedUser
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});



// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
