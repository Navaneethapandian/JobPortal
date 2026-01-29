const express = require("express");
const {
    applytoJob,
    getMyApplications,
    getApplicantsforJobs,
    getApplicantsById,
    updateStatus
} = require("../controllers/applicationController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/:jobId", protect, applytoJob);
router.get("/my",protect,getMyApplications);
router.get("/job/:jobId",protect,getApplicantsforJobs);
router.get("/:id",protect,getApplicantsById);
router.put("/:id/status",protect,updateStatus);

module.exports = router;