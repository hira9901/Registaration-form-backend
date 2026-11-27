const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    dateOfBirth: { type: Date, required: true },
    gender: { type: String, enum: ["male", "female", "other"], required: true },
    country: { type: String, required: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    agreedToTerms: { type: Boolean, required: true },
  },
  { timestamps: true } // adds createdAt + updatedAt automatically
);

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
