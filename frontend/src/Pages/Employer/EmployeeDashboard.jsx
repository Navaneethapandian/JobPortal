import React, { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import DashBoardLayout from "../../components/layout/DashBoardLayout";
import LoadingSpinner from "../../components/LoadingSpinner";
import {
  Briefcase,
  Users,
  CheckCircle,
  TrendingUp,
  PlusIcon,
  Building2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import JobDashBoardCard from "../../components/Cards/JobDashBoardCard";
import ApplicationDashBoardCard from "../../components/Cards/ApplicationDashBoardCard";
import moment from "moment";

const Card = ({ title, subtitle, headerAction, children, className = "" }) => (
  <div className={`bg-white rounded-xl border border-gray-100 shadow-sm ${className}`}>
    {(title || subtitle || headerAction) && (
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div>
          {title && <h2 className="text-lg font-medium">{title}</h2>}
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
        {headerAction && <div>{headerAction}</div>}
      </div>
    )}
    <div className="p-6">{children}</div>
  </div>
);

const StatCard = ({ title, value, icon: Icon, trendValue, color }) => {
  const colorMap = {
    blue: "from-blue-600 to-blue-700",
    green: "from-emerald-600 to-emerald-700",
    purple: "from-violet-600 to-violet-700",
  };

  return (
    <Card className={`bg-gradient-to-br ${colorMap[color] || colorMap.blue} text-white`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/80 text-sm">{title}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>{trendValue}</span>
          </div>
        </div>
        <div className="bg-white/10 p-3 rounded-xl">
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  );
};

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);

  const getDashBoardOverView = async () => {
    try {
      const res = await axiosInstance.get(API_PATHS.ANALYTICS.EMPLOYER_OVERVIEW);
      if (res.status === 200) {
        setDashboardData(res.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getDashBoardOverView();
  }, []);

  const counts = dashboardData?.counts || {};
  const recentJobs = dashboardData?.data?.recentJobs || [];
  const recentApplications = dashboardData?.data?.recentApplications || [];

  return (
    <DashBoardLayout activeMenu="employer-dashboard">
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <StatCard
              title="Active Jobs"
              value={counts.totalActiveJobs || 0}
              icon={Briefcase}
              trendValue={`${counts?.trends?.activeJobs || 0}%`}
              color="blue"
            />
            <StatCard
              title="Total Applications"
              value={counts.totalApplications || 0}
              icon={Users}
              trendValue={`${counts?.trends?.totalApplicants || 0}%`}
              color="green"
            />
            <StatCard
              title="Total Hired"
              value={counts.totalHired || 0}
              icon={CheckCircle}
              trendValue={`${counts?.trends?.totalHired || 0}%`}
              color="purple"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card
              title="Recent Job Posts"
              subtitle="Your latest job postings"
              headerAction={
                <button
                  className="text-sm font-medium text-blue-600 hover:underline"
                  onClick={() => navigate("/manage-jobs")}
                >
                  View All
                </button>
              }
            >
              <div className="space-y-3">
                {recentJobs.slice(0, 3).map((job, index) => (
                  <JobDashBoardCard key={index} job={job} />
                ))}
              </div>
            </Card>

            <Card
              title="Recent Applications"
              subtitle="Latest candidate applications"
              headerAction={
                <button
                  className="text-sm font-medium text-blue-600 hover:underline"
                  onClick={() => navigate("/manage-jobs")}
                >
                  View All
                </button>
              }
            >
              <div className="space-y-3">
                {recentApplications.slice(0, 3).map((data, index) => (
                  <ApplicationDashBoardCard
                    key={index}
                    applicant={data?.applicant || ""}
                    position={data?.job?.title || ""}
                    time={moment(data?.updatedAt).fromNow()}
                  />
                ))}
              </div>
            </Card>
          </div>

          <Card title="Quick Actions" subtitle="Common tasks to get you started">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: "Post a New Job",
                  icon: PlusIcon,
                  color: "bg-blue-100 text-blue-600",
                  path: "/post-job",
                },
                {
                  title: "Review Applications",
                  icon: Users,
                  color: "bg-green-100 text-green-600",
                  path: "/manage-jobs",
                },
                {
                  title: "Company Settings",
                  icon: Building2,
                  color: "bg-purple-100 text-purple-600",
                  path: "/company-profile",
                },
              ].map((action, index) => (
                <button
                  key={index}
                  onClick={() => navigate(action.path)}
                  className="flex items-center space-x-3 p-4 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all duration-200 text-left"
                >
                  <div className={`p-2 rounded-lg ${action.color}`}>
                    <action.icon className="h-5 w-5" />
                  </div>
                  <span className="font-medium text-gray-900">
                    {action.title}
                  </span>
                </button>
              ))}
            </div>
          </Card>
        </div>
      )}
    </DashBoardLayout>
  );
};

export default EmployeeDashboard;
