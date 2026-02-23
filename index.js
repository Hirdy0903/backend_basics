const express = require("express");
const { connectDB } = require("./connection");
const { logReqRes } = require("./middleware/index");
const userRoutes = require("./routes/user");

const app = express();

// ------------------- MongoDB Connection -------------------
connectDB(
  "mongodb+srv://hirdyanshsaxena7:HIRDY0903@hirdyansh.4gmlqyu.mongodb.net/myapp"
);

// ------------------- Body Parsers -------------------
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ------------------- Custom Logger Middleware -------------------
app.use(logReqRes("logs.txt"));

// ------------------- Routes -------------------
app.use("/api/users", userRoutes);  // ✅ plural

// ------------------- 404 Handler -------------------
app.use((req, res) => {
  res.status(404).json({
    error: `Route ${req.originalUrl} not found`
  });
});

// ------------------- Start Server -------------------
app.listen(1011, () => {
  console.log("Server is running on port 1011");
});