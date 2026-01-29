import { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  Calendar, 
  Search, 
  Mail, 
  Download, 
  Eye, 
  ArrowLeft, 
  MapPin, 
  Briefcase 
} from 'lucide-react';
import api from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPath';
import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';
import DashBoardLayout from '../../components/layout/DashBoardLayout';
import StatusBadge from '../../components/StatusBadge';
import ApplicantProfileModal from './ApplicantProfileModel';

const ApplicationViewer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const jobId = location.state?.jobId || null;

  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  // Fetch applications from the backend
  const fetchApplications = async () => {
    try {
      setIsLoading(true);
      const res = await api.get(API_PATHS.APPLICATIONS.JOB_APPLICANTS(jobId));
      const data = res.data || [];
      setApplications(data);

      // If a modal is currently open, update the selectedApplicant state 
      // with the fresh data from the server so the modal updates instantly.
      if (selectedApplicant) {
        const freshAppData = data.find(app => app._id === selectedApplicant._id);
        if (freshAppData) {
          setSelectedApplicant(freshAppData);
        }
      }
    } catch (error) {
      console.error("Error fetching applicants:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (jobId) fetchApplications();
    else navigate('/manage-jobs');
  }, [jobId]);

  // Derived Job Details from the first application record
  const jobDetails = useMemo(() => {
    return applications.length > 0 ? applications[0].job : null;
  }, [applications]);

  // Logic to filter applicants based on the Search Input (name or email)
  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const name = app.applicant?.name || app.applicant?.fullName || "";
      const email = app.applicant?.email || "";
      return (
        name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  }, [applications, searchTerm]);

  return (
    <DashBoardLayout activeMenu="manage-jobs">
      {isLoading ? (
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="min-h-screen p-6 lg:p-10 bg-gray-50/30">
          <div className="max-w-6xl mx-auto">
            {/* Header Section */}
            <div className="flex items-center gap-6 mb-10">
              <button 
                onClick={() => navigate("/manage-jobs")}
                className="flex items-center justify-center bg-white h-12 px-6 rounded-2xl shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors font-bold text-gray-700"
              >
                <ArrowLeft className="w-5 h-5 mr-2" /> Back
              </button>
              <h1 className="text-3xl font-extrabold text-gray-900">Applications Overview</h1>
            </div>

            {/* Blue Job Header Card */}
            <div className="bg-blue-600 rounded-t-[2rem] p-8 text-white shadow-xl relative">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-4">{jobDetails?.title || "Backend Developer"}</h2>
                  <div className="flex items-center gap-8 text-sm font-medium opacity-90">
                    <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {jobDetails?.location}</span>
                    <span className="flex items-center gap-2"><Briefcase className="w-4 h-4" /> {jobDetails?.type}</span>
                    <span className="opacity-70">{jobDetails?.category}</span>
                  </div>
                </div>
                {/* Application Count Badge */}
                <div className="bg-blue-500/40 px-6 py-4 rounded-2xl border border-white/20 font-bold text-lg">
                  {applications.length} Application{applications.length !== 1 && 's'}
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="bg-white rounded-b-[2rem] shadow-xl border border-gray-100 p-8">
              {/* Search Bar */}
              <div className="relative mb-10">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search applicants by name or email..." 
                  className="w-full pl-12 pr-6 py-4 border-2 border-gray-100 rounded-2xl outline-none focus:border-blue-500 transition-all bg-gray-50 font-medium"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Applicant Rows */}
              <div className="space-y-6">
                {filteredApplications.length === 0 ? (
                  <div className="text-center py-10 text-gray-500 font-medium">
                    No applicants found.
                  </div>
                ) : (
                  filteredApplications.map((app) => (
                    <div key={app._id} className="border-2 border-gray-50 rounded-[1.5rem] p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-5">
                        <img 
                          src={app.applicant?.avatar || app.applicant?.profilePicture || "/default-avatar.png"} 
                          className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" 
                          alt={app.applicant?.name || "User"}
                        />
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">
                            {app.applicant?.name || app.applicant?.fullName}
                          </h3>
                          <p className="text-gray-500 font-medium">{app.applicant?.email}</p>
                          <p className="text-xs text-gray-400 font-bold mt-2 flex items-center">
                            <Calendar className="w-3.5 h-3.5 mr-2" /> Applied {moment(app.createdAt).format('Do MMM YYYY')}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <StatusBadge status={app.status} />
                        <button 
                          onClick={() => window.open(app.applicant?.resume || app.resume, '_blank')}
                          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-blue-100 active:scale-95 transition-all"
                        >
                          <Download className="w-4 h-4 mr-2" /> Resume
                        </button>
                        <button 
                          onClick={() => { setSelectedApplicant(app); setIsModalOpen(true); }}
                          className="flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-2xl font-bold text-sm hover:bg-gray-200 transition-colors active:scale-95"
                        >
                          <Eye className="w-4 h-4 mr-2" /> View Profile
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile Modal - Status updates here will trigger fetchApplications */}
      <ApplicantProfileModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        application={selectedApplicant}
        onStatusUpdate={fetchApplications}
      />
    </DashBoardLayout>
  );
};

export default ApplicationViewer;