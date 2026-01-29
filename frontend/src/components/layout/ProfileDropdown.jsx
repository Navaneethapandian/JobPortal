import { ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfileDropdown = ({
  isOpen,
  onToggle,
  avatar,
  companyName,
  email,
  userRole,
  onLogout,
}) => {
  const navigate = useNavigate();

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 transition"
      >
        {avatar ? (
          <img
            src={avatar}
            alt="avatar"
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center">
            <span className="text-white font-semibold">
              {companyName?.charAt(0)?.toUpperCase()}
            </span>
          </div>
        )}

        <div className="text-left">
          <p className="text-sm font-semibold text-gray-800">
            {companyName}
          </p>
          <p className="text-xs text-gray-500">Employer</p>
        </div>

        <ChevronDown className="h-4 w-4 text-gray-500" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-800">
              {companyName}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {email}
            </p>
          </div>

          <a
            onClick={() =>
              navigate(
                userRole === "jobseeker"
                  ? "/profile"
                  : "/company-profile"
              )
            }
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
          >
            View Profile
          </a>

          <div className="border-t border-gray-100">
            <a
              href="#"
              onClick={onLogout}
              className="block px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
            >
              Sign Out
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
