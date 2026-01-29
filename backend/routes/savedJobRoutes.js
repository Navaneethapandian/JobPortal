const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddleware");
const { 
    saveJob,
    unSaveJob,
    getMySavedJobs,
} = require("../controllers/savedJobController");

router.post("/:jobId",protect,saveJob);
router.delete("/:jobId",protect,unSaveJob);
router.get("/my",protect,getMySavedJobs);

module.exports = router;