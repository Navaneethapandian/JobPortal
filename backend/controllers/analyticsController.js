const Job = require("../models/Job");
const Application = require("../models/Application");

const getTrend = (current, previous) => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
};

exports.getEmployerAnalytics = async (req, res) => {
  try {
    if (req.user.role !== "employer") {
      return res.status(403).json({ message: "Access denied" });
    }

    const employerId = req.user._id;

    const now = new Date();
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const jobs = await Job.find({ company: employerId }).select("_id");
    const jobIds = jobs.map(job => job._id);

    const totalActiveJobs = await Job.countDocuments({
      company: employerId,
      isClosed: false,
    });

    const totalApplications = await Application.countDocuments({
      job: { $in: jobIds },
    });

    const totalHired = await Application.countDocuments({
      job: { $in: jobIds },
      status: "Hired",
    });

    const activeJobsThisMonth = await Job.countDocuments({
      company: employerId,
      isClosed: false,
      createdAt: { $gte: startOfThisMonth },
    });

    const activeJobsLastMonth = await Job.countDocuments({
      company: employerId,
      isClosed: false,
      createdAt: {
        $gte: startOfLastMonth,
        $lt: startOfThisMonth,
      },
    });

    const applicationsThisMonth = await Application.countDocuments({
      job: { $in: jobIds },
      createdAt: { $gte: startOfThisMonth },
    });

    const applicationsLastMonth = await Application.countDocuments({
      job: { $in: jobIds },
      createdAt: {
        $gte: startOfLastMonth,
        $lt: startOfThisMonth,
      },
    });

    const hiredThisMonth = await Application.countDocuments({
      job: { $in: jobIds },
      status: "Hired",
      createdAt: { $gte: startOfThisMonth },
    });

    const hiredLastMonth = await Application.countDocuments({
      job: { $in: jobIds },
      status: "Hired",
      createdAt: {
        $gte: startOfLastMonth,
        $lt: startOfThisMonth,
      },
    });

    const activeJobTrend = getTrend(activeJobsThisMonth, activeJobsLastMonth);
    const applicantTrend = getTrend(applicationsThisMonth, applicationsLastMonth);
    const hiredTrend = getTrend(hiredThisMonth, hiredLastMonth);

    const recentJobs = await Job.find({ company: employerId })
      .sort({ createdAt: -1 })
      .limit(5);

    const recentApplications = await Application.find({
      job: { $in: jobIds },
    })
      .populate("job", "title")
      .populate("applicant", "name email")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      counts: {
        totalActiveJobs,
        totalApplications,
        totalHired,
        trends: {
          activeJobs: activeJobTrend,
          totalApplicants: applicantTrend,
          totalHired: hiredTrend,
        },
      },
      data: {
        recentJobs,
        recentApplications,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
