const SavedJob = require("../models/SavedJob");
const Job = require("../models/Job");

exports.saveJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const exists = await SavedJob.findOne({
      job: jobId,
      jobSeeker: req.user._id,
    });

    if (exists) {
      return res.status(400).json({ message: "Job already saved" });
    }

    const savedJob = await SavedJob.create({
      job: jobId,
      jobSeeker: req.user._id,
    });

    res.status(201).json(savedJob);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.unSaveJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const deleted = await SavedJob.findOneAndDelete({
      job: jobId,
      jobSeeker: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Saved job not found" });
    }

    res.status(200).json({ message: "Job removed from saved list" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMySavedJobs = async (req, res) => {
  try {
    const savedJobs = await SavedJob.find({
      jobSeeker: req.user._id,
    }).populate({
      path: "job",
      populate: {
        path: "company",
        select: "name companyName companyLogo",
      },
    });

    res.status(200).json(savedJobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
