const jwt = require("jsonwebtoken"); // Creates login tokens
const User = require("../models/User"); // User model, to work with user data

// Helper: Generate JWT
// A token is like an ID card that proves the user is logged in
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d", // Token stops working after 7 days
  });
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
exports.registerUser = async (req, res) => {
  // Get the data sent by the user
  const { name, email, password } = req.body;

  try {
    // Make sure no field is missing
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    // Check if this email is already registered
    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Save the new user (the model hashes the password automatically)
    const user = await User.create({ name, email, password });

    // Send back user details and a token (never send the password)
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error); // Shows the real error in your terminal
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.loginUser = async (req, res) => {
  // Get email and password sent by the user
  const { email, password } = req.body;

  try {
    // Make sure both fields are given
    if (!email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    // Find the user by email
    // "+password" is needed because the model hides the password
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");

    // Check that the user exists and the password matches
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Login successful: send user details and a token
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get logged-in user's profile
// @route   GET /api/auth/profile
// @access  Private (login required)
exports.getProfile = async (req, res) => {
  try {
    // req.user is set by the "protect" middleware after checking the token
    const user = await User.findById(req.user.id);

    // If no user is found
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Send the user details (password is hidden by the model)
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      isPro: user.isPro,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Update logged-in user's profile
// @route   PUT /api/auth/profile
// @access  Private (login required)
exports.updateUserProfile = async (req, res) => {
  try {
    // Find the logged-in user
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update only the fields the user sent, keep the old value otherwise
    user.name = req.body.name || user.name;
    user.avatar = req.body.avatar ?? user.avatar; // "" is allowed, to remove the picture

    // Save the changes to the database
    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      avatar: updatedUser.avatar,
      isPro: updatedUser.isPro,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};