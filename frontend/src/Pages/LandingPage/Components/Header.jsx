import { Briefcase } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const Header = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const goToDashboard = () => {
    if (user?.role === "employer") {
      navigate("/employer-dashboard");
    } else {
      navigate("/dashboard"); 
    }
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-md shadow-blue-200">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              JobPortal
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <span
              onClick={() => navigate("/find-jobs")}
              className="cursor-pointer text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
            >
              Find Jobs
            </span>
            <span
              onClick={() =>
                navigate(
                  isAuthenticated && user?.role === "employer"
                    ? "/employer-dashboard"
                    : "/login"
                )
              }
              className="cursor-pointer text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
            >
              For Employers
            </span>
          </nav>
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="hidden sm:block text-right">
                  <p className="text-xs text-gray-400">Welcome,</p>
                  <p className="text-sm font-bold text-gray-900">{user?.name || user?.fullName || "User"}</p>
                </div>
                
                <button
                  onClick={goToDashboard}
                  className="px-5 py-2 bg-blue-600 text-white text-sm rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
                >
                  Dashboard
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => navigate("/login")}
                  className="px-4 py-2 text-gray-600 hover:text-blue-600 font-bold text-sm transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate("/signup")}
                  className="px-5 py-2 bg-blue-600 text-white text-sm rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;