
// Import mongoose
const mongoose = require("mongoose");

// Create the User Schema
const userSchema = new mongoose.Schema({
  // User's first name
  firstName: {
    type: String,
    required: true
  },

  // User's last name
  lastName: {
    type: String,
    required: true
  },

  // User's email
  email: {
    type: String,
    required: true,
    unique: true
  },

  // User's age
  age: {
    type: Number,
    required: true
  }
});

//  export the User model
module.exports = mongoose.model("User", userSchema);
