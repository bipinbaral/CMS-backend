const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) {
    console.warn("MongoDB URI not set. Skipping DB connection (set MONGO_URI or MONGODB_URI in .env).");
    return;
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    console.error("App will continue running without DB. Fix the MONGO_URI env var to enable DB.");
    // Do NOT exit the process during development; let the app run so nodemon doesn't crash.
  }
};

module.exports = connectDB;
