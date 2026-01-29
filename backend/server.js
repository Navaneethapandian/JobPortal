require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const savedJobRoutes = require("./routes/savedJobRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();

app.use(
    cors({
        origin: "*",
        methods: ["GET","POST","PUT","DELETE"],
        allowedHeaders: ["Content-Type","Authorization"]
    })
);

connectDB();

app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes)
app.use("/api/jobs",jobRoutes)
app.use("/api/applications",applicationRoutes)
app.use("/api/save-jobs",savedJobRoutes);
app.use("/api/analytics",analyticsRoutes);

app.use("/uploads",express.static(path.join(__dirname,"uploads"),{}));

const PORT = process.env.PORT || 5000;
app.listen(5000,()=>console.log(`Server running on port is ${PORT}`));

app.use((err, req, res, next) => {
  console.error("🔥 GLOBAL ERROR");
  console.error("PATH:", req.originalUrl);
  console.error("METHOD:", req.method);
  console.error(err.stack);

  res.status(500).json({
    message: err.message,
    path: req.originalUrl,
  });
});

