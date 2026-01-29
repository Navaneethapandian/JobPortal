import React, { useState } from 'react';
import { X, Download } from 'lucide-react';
import moment from 'moment';
import api from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPath';
import { toast } from 'react-hot-toast';
import StatusBadge from '../../components/StatusBadge';

const ApplicantProfileModal = ({ isOpen, onClose, application, onStatusUpdate }) => {
  const [updating, setUpdating] = useState(false);

  if (!isOpen || !application) return null;

  const handleStatusChange = async (newStatus) => {
    try {
      setUpdating(true);
      // Backend update call
      const res = await api.put(API_PATHS.APPLICATIONS.UPDATE_STATUS(application._id), { status: newStatus });
      
      if (res.status === 200) {
        toast.success(`Application status updated successfully`);
        
        // IMPORTANT: Parent component-il ulla fetchApplications() function-ai 
        // intha prop moolam call seivathal list udane refresh aagum.
        if (onStatusUpdate) {
          await onStatusUpdate(); 
        }
      }
    } catch (error) {
      console.error("Error:", error.message);
      toast.error("Failed to update status");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-[2rem] w-full max-w-lg shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-200">
        
        <button onClick={onClose} className="absolute right-6 top-6 p-2 hover:bg-gray-100 rounded-full z-10">
          <X className="w-6 h-6 text-gray-400" />
        </button>

        <div className="p-10">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="w-24 h-24 rounded-full border-4 border-gray-50 shadow-sm mb-4 overflow-hidden">
              <img 
                src={application.applicant?.avatar || application.applicant?.profilePicture} 
                className="w-full h-full object-cover" 
                alt={application.applicant?.name}
              />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">{application.applicant?.name}</h2>
            <p className="text-gray-500 font-medium">{application.applicant?.email}</p>
          </div>

          <div className="bg-gray-50/80 rounded-2xl p-6 mb-4 border border-gray-100 text-left">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Applied Position</h3>
            <div className="flex flex-col">
              <span className="font-bold text-gray-800 text-lg">{application.job?.title}</span>
              <span className="text-gray-500 text-sm font-medium mt-1">
                {application.job?.location} • {application.job?.type}
              </span>
            </div>
          </div>

          <div className="bg-gray-50/80 rounded-2xl p-6 mb-8 border border-gray-100 text-left">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Application Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-medium">Status:</span>
                <StatusBadge status={application.status} />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-medium">Applied Date:</span>
                <span className="font-bold text-gray-800">
                   {moment(application.createdAt).format('Do MMM YYYY')}
                </span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => window.open(application.applicant?.resume || application.resume, '_blank')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all mb-8 shadow-lg shadow-blue-200"
          >
            <Download className="w-5 h-5" /> Download Resume
          </button>

          <div className="text-left">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-wider block mb-3 ml-1">Change Application Status</label>
            <div className="relative">
              <select 
                value={application.status}
                disabled={updating}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="w-full border-2 border-gray-100 rounded-2xl px-5 py-4 bg-white font-bold text-gray-700 outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer"
              >
                <option value="Applied">Applied</option>
                <option value="In Review">In Review</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                ▼
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicantProfileModal;