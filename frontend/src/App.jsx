import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import LandingPage from "./Pages/LandingPage/LandingPage"
import Signup from "./Pages/Auth/Signup"
import Login from "./Pages/Auth/Login"
import JobSeekerDashBoard from "./Pages/JobSeeker/JobSeekerDashBoard"
import JobDetail from "./Pages/JobSeeker/JobDetail"
import SavedJobs from "./Pages/JobSeeker/SavedJobs"
import UserProfile from "./Pages/JobSeeker/UserProfile"
import ProtectedRoutes from "./routes/ProtectedRoutes"
import EmployeeDashboard from "./Pages/Employer/EmployeeDashboard"
import JobPostingForm from "./Pages/Employer/JobPostingForm"
import ManageJobs from "./Pages/Employer/ManageJobs"
import ApplicationViewer from "./Pages/Employer/ApplicationViewer"
import EmployerProfilePage from "./Pages/Employer/EmployerProfilePage"
import { AuthProvider } from "./context/AuthContext"
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          <Route path="/find-jobs" element ={ <JobSeekerDashBoard />} />
          <Route path="/job/:jobId" element={<JobDetail />} />
          <Route path="/saved-jobs" element={<SavedJobs />} />
          <Route path="/profile"  element={<UserProfile />} />

          <Route element={<ProtectedRoutes requiredRole = "employer" />}>
            <Route path="/employer-dashboard" element={<EmployeeDashboard />} />
            <Route path="/post-job" element={<JobPostingForm />} />
            <Route path="/manage-jobs" element={<ManageJobs />} />
            <Route path="/applicants" element={<ApplicationViewer />} />
            <Route path="/company-profile" element={<EmployerProfilePage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        toastStyle={{
          backgroundColor: "white",
          color: "#1f2937",
          borderRadius: "12px",
          fontWeight: "500",
          fontSize: "14px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          border: "1px solid #f3f4f6"
        }}
      />
    </AuthProvider>
  )
}

export default App