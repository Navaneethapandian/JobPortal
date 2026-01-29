const express = require("express");
const router = express.Router();

const { register, login, getMe } = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");

router.post("/register",   upload.single("resume"),register);
router.post("/login", login);
router.get("/me", protect, getMe);

router.post(
  "/upload-image",
  upload.any(),
  (req, res) => {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const file = req.files[0];
    const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${file.filename}`;

    res.status(200).json({ fileUrl });
  }
);

module.exports = router;
