import React from "react";
import { useAuth } from "../../context/AuthContext";
import { ArrowLeft, Building2, Clock, MapPin } from "lucide-react";
import { CATEGORIES, JOB_TYPES } from "../../utils/data";

const JobPostingPreview = ({ formData, setIsPreview }) => {
  const { user } = useAuth();
  const currencies = [{ value: "usd", label: "$" }];

  return (
    <div className="min-h-screen bg-gradient-to-tr from-slate-50 via-blue-50/30 to-purple-50/20 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Job Preview
              </h2>
              <p className="text-sm text-gray-500">
                Review your job posting before publishing
              </p>
            </div>

            <button
              onClick={() => setIsPreview(false)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-white border border-gray-200 rounded-lg hover:bg-blue-600 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to edit</span>
            </button>
          </div>

          <div className="border border-gray-200 rounded-xl p-6 space-y-6">
            <div className="flex justify-between items-start">
              <div className="space-y-3">
                <h1 className="text-2xl font-bold text-gray-900">
                  {formData.jobTitle || "Job Title"}
                </h1>

                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>
                    {formData.isRemote
                      ? "Remote"
                      : formData.location || "Location"}
                  </span>

                  {formData.isRemote && formData.location && (
                    <span className="text-gray-400">
                      · {formData.location}
                    </span>
                  )}
                </div>
              </div>

              {/* Company Logo */}
              {user?.companyLogo ? (
                <img
                  src={user.companyLogo}
                  alt="Company Logo"
                  className="w-16 h-16 object-contain rounded-lg border"
                />
              ) : (
                <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-gray-100 border">
                  <Building2 className="w-8 h-8 text-gray-400" />
                </div>
              )}
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
                {
                  CATEGORIES.find(
                    (c) => c.value === formData.category
                  )?.label || "Category"
                }
              </span>

              <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-medium">
                {
                  JOB_TYPES.find(
                    (jt) => jt.value === formData.jobType
                  )?.label || "Job Type"
                }
              </span>

              <div className="flex items-center gap-1 text-gray-500">
                <Clock className="w-4 h-4" />
                <span>Posted just now</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Job Description
              </h3>
              <p className="text-gray-600 whitespace-pre-line">
                {formData.description || "No description provided."}
              </p>
            </div>

            {/* Requirements */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Requirements
              </h3>
              <p className="text-gray-600 whitespace-pre-line">
                {formData.requirements || "No requirements provided."}
              </p>
            </div>

            {/* Salary */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Salary Range
              </h3>
              <p className="text-gray-700 font-medium">
                {currencies[0].label}
                {formData.salaryMin || "0"} – {currencies[0].label}
                {formData.salaryMax || "0"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobPostingPreview;
