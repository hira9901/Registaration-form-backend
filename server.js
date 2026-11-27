require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/auth");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

// Reuse the DB connection (important for Vercel serverless)
let connection;
async function connectDB() {
  if (connection) return connection;
  connection = mongoose.connect(process.env.MONGO_URI);
  await connection;
  console.log("MongoDB connected");
  return connection;
}

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    connection = null;
    console.error("DB error:", err.message);
    res.status(500).json({ message: "Database connection failed." });
  }
});

app.get("/", (req, res) => res.send("Registration API is running"));
app.use("/api", authRoutes);

const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

module.exports = app; // Vercel uses this export
