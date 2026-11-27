const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// POST /api/register
router.post("/register", async (req, res) => {
  try {
    const { firstName, lastName, email, phone, dateOfBirth, gender, country, password, agreedToTerms } = req.body;

    if (!firstName || !lastName || !email || !phone || !dateOfBirth || !gender || !country || !password) {
      return res.status(400).json({ message: "Please fill in all fields." });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }
    if (!agreedToTerms) {
      return res.status(400).json({ message: "You must accept the terms and conditions." });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({ message: "This email is already registered." });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName, lastName, email, phone, dateOfBirth, gender, country,
      password: hashed,
      agreedToTerms,
    });

    res.status(201).json({
      message: "Registration successful!",
      user: { id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error. Please try again." });
  }
});

module.exports = router;
