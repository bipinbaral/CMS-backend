const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/clients", require("./routes/clientRoutes"));
app.use("/api/users", require("./routes/userRoutes")); // placeholder if you want users

// Error handler middleware (should be after routes)
app.use(require("./middleware/errorHandler"));

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
