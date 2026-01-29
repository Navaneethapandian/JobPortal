const Application = require("../models/Application");
const Job = require("../models/Job");

exports.applytoJob = async (req, res) => {
  try {
    if(req.user.role !== "jobseeker"){
        return res.status(403).json({ message:"Only Job seekers can apply"});
    }
    const existing = await Application.findOne({
      job: req.params.jobId,
      applicant: req.user._id,
    });

    if (existing) {
      return res.status(400).json({ message: "Already applied to this job" });
    }

    const application = await Application.create({
      job: req.params.jobId,
      applicant: req.user._id,
      resume: req.user.resume,
    });

    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      applicant: req.user._id,
    })
      .populate("job","title company location type")
      .sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getApplicantsforJobs = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.company.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const applications = await Application.find({ job: jobId })
      .populate("job", "title location category type")
      .populate("applicant", "name email avatar resume");

    res.status(200).json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getApplicantsById = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate("applicant", "name email avatar resume")
      .populate({
        path: "job",
        select: "title company",
        populate: {
          path: "company",
          select: "_id",
        },
      });

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    const employerId = application.job.company.toString();
    const applicantId = application.applicant._id.toString();
    const userId = req.user._id.toString();

    if (employerId !== userId && applicantId !== userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.status(200).json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findById(req.params.id)
      .populate({
        path: "job",
        select: "company",
      });

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (!application.job || !application.job.company) {
      return res.status(400).json({ message: "Invalid application data" });
    }

    console.log("JOB COMPANY:", application.job.company.toString());
    console.log("LOGGED USER:", req.user._id.toString());

    if (
      application.job.company.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    application.status = status;
    await application.save();

    res.status(200).json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


