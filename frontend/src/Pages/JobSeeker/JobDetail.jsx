import {
  MapPin,
  DollarSign,
  Clock,
  Users,
  Bookmark,
} from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { useParams, useNavigate } from "react-router-dom"
import api from "../../utils/axiosInstance"
import { API_PATHS } from "../../utils/apiPath"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import Navbar from "../../components/layout/Navbar"

const JobDetail = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [jobDetail, setjobDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  const getJobDetailsById = async () => {
    try {
      setLoading(true);
      const res = await api.get(API_PATHS.JOBS.GET_BY_ID(jobId), { 
        params: { userId: user?._id || null } 
      });
      setjobDetail(res.data);
    } catch (err) {
      toast.error("Failed to load job details");
      navigate("/find-jobs");
    } finally {
      setLoading(false);
    }
  };

  const applyToJob = async () => {
    try {
      if (jobId) {
        await api.post(API_PATHS.APPLICATIONS.APPLY(jobId));
        toast.success("Applied to job successfully");
        getJobDetailsById();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Error applying");
    }
  };

  useEffect(() => {
    if (jobId) {
      getJobDetailsById();
    }
  }, [jobId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC]">
        <Navbar />
        <div className="flex items-center justify-center h-[80vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-24">
        {jobDetail && (
          <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-gray-100">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-md border border-gray-100 flex items-center justify-center p-3">
                  {jobDetail?.company?.companyLogo ? (
                    <img src={jobDetail.company.companyLogo} alt="Logo" className="w-full h-full object-contain" />
                  ) : (
                    <div className="text-blue-600 font-bold text-xl">{jobDetail?.title?.charAt(0)}</div>
                  )}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{jobDetail?.title}</h1>
                  <div className="flex items-center text-gray-500 gap-2 font-medium">
                    <MapPin className="w-4 h-4" />
                    <span>{jobDetail?.location}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 w-full md:w-auto">
                <button className="p-3.5 rounded-2xl border border-gray-200 text-gray-400 hover:bg-gray-50 transition-all">
                  <Bookmark 
                    className="w-6 h-6" 
                    fill={jobDetail?.isSaved ? "#3B82F6" : "none"} 
                    stroke={jobDetail?.isSaved ? "#3B82F6" : "currentColor"} 
                  />
                </button>
                <button 
                  onClick={applyToJob}
                  disabled={jobDetail?.applicationStatus}
                  className={`flex-1 md:flex-none px-10 py-3.5 rounded-2xl font-bold transition-all shadow-lg ${
                    jobDetail?.applicationStatus 
                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-100'
                  }`}
                >
                  {jobDetail?.applicationStatus ? "Applied" : "Apply Now"}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-10">
              <span className="px-5 py-2 rounded-full bg-blue-50 text-blue-600 font-bold text-sm border border-blue-100">
                {jobDetail?.category}
              </span>
              <span className="px-5 py-2 rounded-full bg-purple-50 text-purple-600 font-bold text-sm border border-purple-100">
                {jobDetail?.type}
              </span>
              <span className="px-5 py-2 rounded-full bg-gray-50 text-gray-600 font-bold text-sm border border-gray-100 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {new Date(jobDetail?.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>

            <div className="bg-[#F0FDF4] rounded-[1.5rem] p-6 mb-12 flex items-center justify-between border border-[#DCFCE7]">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-[#22C55E] flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-bold mb-1">Compensation</p>
                  <p className="text-xl font-black text-gray-900">
                    ₹{parseInt(jobDetail?.salaryMin).toLocaleString()} - ₹{parseInt(jobDetail?.salaryMax).toLocaleString()} 
                    <span className="ml-2 text-gray-500 font-medium text-sm">per year</span>
                  </p>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-[#DCFCE7] rounded-xl text-[#166534] font-bold text-sm">
                <Users className="w-4 h-4" />
                Competitive
              </div>
            </div>

            <div className="space-y-12">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-6 bg-purple-600 rounded-full"></div>
                  <h3 className="text-xl font-bold text-gray-900">About This Role</h3>
                </div>
                <div className="bg-gray-50 rounded-2xl p-8 text-gray-700 leading-relaxed font-medium whitespace-pre-line">
                  {jobDetail?.description}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-6 bg-pink-600 rounded-full"></div>
                  <h3 className="text-xl font-bold text-gray-900">What We're Looking For</h3>
                </div>
                <div className="bg-[#FFF1F2]/50 rounded-2xl p-8 text-gray-700 leading-relaxed font-medium border border-[#FFE4E6] whitespace-pre-line">
                  {jobDetail?.requirements}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetail;