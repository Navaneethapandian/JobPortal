import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DashBoardLayout from "../../components/layout/DashBoardLayout";
import {
  AlertCircle,
  Briefcase,
  DollarSign,
  Eye,
  MapPin,
  Send,
  Users,
} from "lucide-react";
import InputField from "../../components/Input/InputField";
import SelectField from "../../components/Input/SelectField";
import TextAreaField from "../../components/Input/TextAreaField";
import { CATEGORIES, JOB_TYPES } from "../../utils/data";
import api from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { toast } from "react-hot-toast";
import JobPostingPreview from "../../components/Cards/JobPostingPreview";
const JobPostingForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const jobId = location?.state?.jobId || null;

  const [formData, setFormData] = useState({
    jobTitle: "",
    location: "",
    category: "",
    jobType: "",
    description: "",
    requirements: "",
    salaryMin: "",
    salaryMax: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPreview, setIsPreview] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    const errors = validateForm(formData);
    if(Object.keys(errors).length > 0) {
      setErrors(errors);
      return;
    }

    setIsSubmitting(true);

    const jobPayload = {
      title: formData.jobTitle,
      location: formData.location,
      category: formData.category,
      type: formData.jobType,
      description: formData.description,
      requirements: formData.requirements,
      salaryMin: formData.salaryMin,
      salaryMax: formData.salaryMax,
    };

    try{
      const res = jobId
      ? await api.put(API_PATHS.JOBS.UPDATE(jobId),jobPayload)
      : await api.post(API_PATHS.JOBS.CREATE, jobPayload);
      
      if(res.status === 200 || res.status === 201){
        toast.success(
          jobId ? "Job updated successfully!" : "Job posted successfully!"
        );
        setFormData({
          jobTitle: "",
          location: "",
          category: "",
          jobType: "",
          description: "",
          requirements: "",
          salaryMin: "",
          salaryMax: "",
        });
        navigate("/employer-dashboard");
      }
      toast.error("An unexpected error occurred. Please try again.");
    } catch(error){
      if(error.response?.data?.message){
      console.error("Error submitting job posting:", error.response.data.message);
      toast.error("Failed to submit job posting. Please try again.");
      } else {
        console.error("Error submitting job posting:", error);
        toast.error("Failed to submit job posting. Please try again.");
      }
    } finally{
      setIsSubmitting(false);
    }
  };

  const validateForm = (formData) => {
    const errors = {};
    if(!formData.jobTitle) errors.jobTitle = "Job Title is required.";
    if(!formData.category) errors.category = "Category is required.";
    if(!formData.jobType) errors.jobType = "Job Type is required.";
    if(!formData.description.trim()) errors.description = "Job Description is required.";
    if(!formData.requirements.trim()) errors.requirements = "Requirements are required.";
    if(!formData.salaryMin || !formData.salaryMax) {
      errors.salary = "Both minimum and maximum salary are required.";
    } else if (parseInt(formData.salaryMin) > parseInt(formData.salaryMax)) {
      errors.salary = "Minimum salary cannot be greater than maximum salary.";
    }
    return errors;
  };

  const isFormValid = () => {
    const validationErrors = validateForm(formData);
    return Object.keys(validationErrors).length === 0;
  };

useEffect(() => {
  const fetchJobDetails = async () => {
    if (jobId) {
      try {
        const res = await api.get(API_PATHS.JOBS.GET_BY_ID(jobId));

        if (res.status === 200) {
          setFormData({
            jobTitle: res.data.title,
            location: res.data.location,
            category: res.data.category,
            jobType: res.data.type,
            description: res.data.description,
            requirements: res.data.requirements,
            salaryMin: res.data.salaryMin,
            salaryMax: res.data.salaryMax,
          });
        }
      } catch (error) {
        console.error("Error fetching job details:", error);
        toast.error("Failed to load job details. Please try again.");
      }
    }
  };

  fetchJobDetails();
  return () => {};
}, []);

  
  if (isPreview) {
    return (
      <DashBoardLayout activeMenu="post-job">
        <JobPostingPreview formData={formData} setIsPreview={setIsPreview} />
      </DashBoardLayout>
    );
  }
  return (
    <DashBoardLayout activeMenu="post-job">
      <div className="min-h-screen bg-gradient-to-tr from-slate-50 via-blue-50/30 to-purple-50/20 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white shadow-xl rounded-2xl p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                  Post a New Job
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Fill out the form below to create your job posting.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsPreview(true)}
                disabled={!isFormValid()}
                className="group flex items-center space-x-2 px-6 py-3 text-sm font-medium text-gray-600 hover:text-white bg-white/50 hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 border border-gray-200 hover:border-transparent rounded-xl transition-all duration-300 shadow-lg shadow-gray-100 hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Eye className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                <span>Preview</span>
              </button>
            </div>

            {/* Form Fields */}
            <div className="space-y-6">
              <InputField
                label="Job Title"
                id="jobTitle"
                placeholder="e.g. Senior Software Engineer"
                value={formData.jobTitle}
                onChange={(e) =>
                  handleInputChange("jobTitle", e.target.value)
                }
                error={errors.jobTitle}
                required
                icon={Briefcase}
              />

              <InputField
                label="Location"
                id="location"
                placeholder="e.g. New York, NY"
                value={formData.location}
                onChange={(e) =>
                  handleInputChange("location", e.target.value)
                }
                error={errors.location}
                icon={MapPin}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SelectField
                  label="Category"
                  id="category"
                  value={formData.category}
                  onChange={(e) =>
                    handleInputChange("category", e.target.value)
                  }
                  options={CATEGORIES}
                  placeholder="Select Job Category"
                  error={errors.category}
                  required
                  icon={Users}
                />

                <SelectField
                  label="Job Type"
                  id="jobType"
                  value={formData.jobType}
                  onChange={(e) =>
                    handleInputChange("jobType", e.target.value)
                  }
                  options={JOB_TYPES}
                  placeholder="Select Job Type"
                  error={errors.jobType}
                  required
                  icon={Briefcase}
                />
              </div>

              <TextAreaField
                label="Job Description"
                id="description"
                placeholder="Describe the job responsibilities and requirements"
                value={formData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
                error={errors.description}
                helperText="Provide a detailed description to attract suitable candidates."
                required
              />

              <TextAreaField
                label="Requirements"
                id="requirements"
                placeholder="List the job requirements"
                value={formData.requirements}
                onChange={(e) =>
                  handleInputChange("requirements", e.target.value)
                }
                error={errors.requirements}
                helperText="List the necessary skills and qualifications."
                required
              />

              {/* Salary */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Salary Range <span className="text-red-500">*</span>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  {/* Min */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <DollarSign className="w-5 h-5 text-gray-500" />
                    </div>
                    <input
                      type="number"
                      placeholder="Min"
                      value={formData.salaryMin}
                      onChange={(e) =>
                        handleInputChange("salaryMin", e.target.value)
                      }
                      className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 focus:border-blue-500 transition-colors duration-200"
                    />
                  </div>

                  {/* Max */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <DollarSign className="w-5 h-5 text-gray-500" />
                    </div>
                    <input
                      type="number"
                      placeholder="Max"
                      value={formData.salaryMax}
                      onChange={(e) =>
                        handleInputChange("salaryMax", e.target.value)
                      }
                      className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 focus:border-blue-500 transition-colors duration-200"
                    />
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting || !isFormValid()}
                  className="w-full flex items-center justify-center px-4 py-3 border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-300"
                >
                  {isSubmitting ? (
                    <>
                      <span>Publishing Job...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Publish Job
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashBoardLayout>
  );
};

export default JobPostingForm;
