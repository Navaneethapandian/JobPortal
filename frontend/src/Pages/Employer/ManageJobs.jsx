import { useEffect, useMemo, useState } from "react";
import DashBoardLayout from "../../components/layout/DashBoardLayout";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import {
  Trash2,
  Edit,
  Search,
  Plus,
  ChevronUp,
  X,
  User,
} from "lucide-react";
import moment from "moment";
import { toast } from "react-hot-toast";

// Skeleton Loader Component for better UX
const LoadingRow = () => (
  <tr className="animate-pulse">
    <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-3/4"></div></td>
    <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-1/2"></div></td>
    <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-1/4"></div></td>
    <td className="px-6 py-5"><div className="h-4 bg-gray-200 rounded w-1/4"></div></td>
  </tr>
);

const ManageJobs = () => {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("createdAt");
  const [sortDirection, setSortDirection] = useState("desc");
  const [isLoading, setIsLoading] = useState(false);

  const itemsPerPage = 8;

  const getPostedJob = async (disableLoader = false) => {
    if (!disableLoader) setIsLoading(true);
    try {
      const res = await api.get(API_PATHS.JOBS.EMPLOYER_JOBS);
      if (res.status === 200) {
        const formattedJobs = (res.data || []).map((job) => ({
          id: job._id,
          title: job.title,
          status: job.isClosed ? "Closed" : "Active",
          applicants: job.applicationCount || 0,
          datePosted: moment(job.createdAt).format("MMM DD, YYYY"),
          company: job?.company?.companyName || "My Company", // Added fallback
          logo: job?.company?.companyLogo,
        }));
        setJobs(formattedJobs);
      }
    } catch (error) {
      console.error("Fetch Error:", error.message);
      toast.error("Failed to load jobs");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getPostedJob();
  }, []);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  const filteredAndSortedJobs = useMemo(() => {
    let filtered = [...jobs];

    if (searchTerm) {
      filtered = filtered.filter((job) =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== "All") {
      filtered = filtered.filter((job) => job.status === statusFilter);
    }

    filtered.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [jobs, searchTerm, statusFilter, sortField, sortDirection]);

  const totalPages = Math.ceil(filteredAndSortedJobs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedJobs = filteredAndSortedJobs.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleStatusChange = async (jobId) => {
    try {
      await api.put(API_PATHS.JOBS.TOGGLE_CLOSE(jobId));
      toast.success("Status updated");
      getPostedJob(true);
    } catch (error) {
      console.error("Status Update Error:", error.message);
      toast.error("Failed to update status");
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      await api.delete(API_PATHS.JOBS.DELETE(jobId));
      setJobs(jobs.filter((job) => job.id !== jobId));
      toast.success("Job deleted successfully");
    } catch (error) {
      console.error("Delete Error:", error.message);
      toast.error("Error deleting job");
    }
  };

  const SortIcon = ({ field }) => (
    <ChevronUp 
      className={`w-4 h-4 ml-1 transition-transform ${
        sortField === field && sortDirection === "desc" ? "rotate-180" : ""
      } ${sortField === field ? "text-blue-600" : "text-gray-400"}`} 
    />
  );

  return (
    <DashBoardLayout activeMenu="manage-jobs">
      <div className="min-h-screen p-4 sm:p-6 lg:p-8 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Job Management</h1>
              <p className="text-gray-600 mt-1">
                Manage your posted jobs, view applications, and update status.
              </p>
            </div>
            <button
              onClick={() => navigate("/post-job")}
              className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add New Job
            </button>
          </div>

          {/* Filters Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search jobs by title..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-gray-50 transition-all"
                />
              </div>

              <div className="w-full lg:w-48">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-600 uppercase cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort("title")}>
                      <div className="flex items-center">Job Title <SortIcon field="title" /></div>
                    </th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-600 uppercase cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort("status")}>
                      <div className="flex items-center">Status <SortIcon field="status" /></div>
                    </th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-600 uppercase cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort("applicants")}>
                      <div className="flex items-center">Applicants <SortIcon field="applicants" /></div>
                    </th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {isLoading ? (
                    Array.from({ length: 5 }).map((_, i) => <LoadingRow key={i} />)
                  ) : paginatedJobs.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="py-20 text-center">
                        <div className="flex flex-col items-center">
                          <Search className="w-12 h-12 text-gray-300 mb-3" />
                          <p className="text-gray-500 text-lg">No jobs found matching your criteria.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginatedJobs.map((job) => (
                      <tr key={job.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="text-sm font-bold text-gray-900">{job.title}</div>
                          <div className="text-xs text-gray-500">{job.datePosted}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                            job.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                          }`}>
                            {job.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => navigate("/applicants", { state: { jobId: job.id } })}
                            className="flex items-center text-blue-600 hover:text-blue-800 font-medium group"
                          >
                            <User className="w-4 h-4 mr-1.5 group-hover:scale-110 transition-transform" />
                            {job.applicants} Applicants
                          </button>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              title="Edit"
                              onClick={() => navigate("/post-job", { state: { jobId: job.id } })}
                              className="p-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                            title={job.status === "Active" ? "Close Job" : "Activate Job"}
                            onClick={() => handleStatusChange(job.id)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                              job.status === "Active" 
                                ? "text-orange-600 hover:bg-orange-50" 
                                : "text-green-600 hover:bg-green-50"
                            }`}
                          >
                            {job.status === "Active" ? (
                              <>
                                <X className="w-4 h-4" />
                                <span>Close</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-4 h-4" />
                                <span>Activate</span>
                              </>
                            )}
                          </button>
                            <button
                              title="Delete"
                              onClick={() => handleDeleteJob(job.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {totalPages > 1 && (
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600">
                  Showing <span className="font-semibold">{startIndex + 1}</span> to{" "}
                  <span className="font-semibold">
                    {Math.min(startIndex + itemsPerPage, filteredAndSortedJobs.length)}
                  </span>{" "}
                  of <span className="font-semibold">{filteredAndSortedJobs.length}</span> results
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1.5 text-sm font-medium bg-white border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-opacity"
                  >
                    Previous
                  </button>
                  <div className="flex gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-9 h-9 text-sm font-medium rounded-lg transition-colors ${
                          currentPage === pageNum
                            ? "bg-blue-600 text-white"
                            : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1.5 text-sm font-medium bg-white border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-opacity"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashBoardLayout>
  );
};

export default ManageJobs;