import React, { useState, useEffect } from "react";
import { Bookmark, ArrowLeft, Grid, List } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { toast } from "react-toastify";
import Navbar from "../../components/layout/Navbar";
import JobCard from "../../components/Cards/JobCard";

const SavedJobs = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [savedJobs, setSavedJobs] = useState([]);
  const [viewMode, setViewMode] = useState("grid");
  const [loading, setLoading] = useState(true);

  const getSaveJob = async () => {
    try {
      setLoading(true);
      const res = await api.get(API_PATHS.SAVED_JOBS.MY_SAVED);
      setSavedJobs(res.data || []);
    } catch (err) {
      console.error("Error fetching saved jobs:", err);
      toast.error("Failed to load saved jobs");
    } finally {
      setLoading(false);
    }
  };

  const handleUnsavedJob = async (jobId) => {
    try {
      await api.delete(API_PATHS.SAVED_JOBS.UNSAVE(jobId));
      toast.success("Job removed successfully!");
      setSavedJobs((prev) => prev.filter((item) => item.job._id !== jobId));
    } catch (err) {
      console.error("Error:",err);
      toast.error("Something went wrong! Try again");
    }
  };

  useEffect(() => {
    if (user) {
      getSaveJob();
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10 mt-16">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Saved Jobs</h1>
          </div>

          <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-all ${
                viewMode === "grid"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-all ${
                viewMode === "list"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {savedJobs.length === 0 && !loading ? (
          <div className="bg-white rounded-3xl border border-dashed border-gray-300 py-20 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6">
              <Bookmark className="w-10 h-10 text-blue-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              No saved jobs found
            </h3>
            <p className="text-gray-500 mb-8 max-w-xs">
              Jobs you bookmark will appear here for easy access later.
            </p>
            <button
              onClick={() => navigate("/find-jobs")}
              className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Browse Jobs
            </button>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 gap-8"
                : "flex flex-col gap-6"
            }
          >
            {savedJobs.map((savedJob) => (
              <JobCard
                key={savedJob._id}
                job={savedJob.job}
                onClick={() => navigate(`/job/${savedJob.job._id}`)}
                onToggleSave={() => handleUnsavedJob(savedJob.job._id)}
                saved={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedJobs;