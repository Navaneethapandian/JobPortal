const express = require("express");
const router = express.Router();

const { getEmployerAnalytics } = require("../controllers/analyticsController");
const { protect, authorize } = require("../middlewares/authMiddleware");

router.get("/overview", protect, authorize("employer"), getEmployerAnalytics);

module.exports = router;