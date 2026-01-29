import { Clock } from "lucide-react";
import React from "react";

const ApplicationDashBoardCard = ({ applicant, position, time }) => {
  const initials =
    applicant.name
      ?.split(" ")
      ?.map((n) => n[0])
      ?.join("")

  return (
    <div className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition">
      <div className="flex items-center space-x-4">
    <div className="h-10 w-10 bg-indigo-500 rounded-xl flex items-center justify-center">
          <span className="text-white text-sm font-medium">
            {initials}
          </span>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-900">
            {applicant?.name || "Unknown"}
          </h4>
          <p className="text-xs text-gray-500">{position}</p>
        </div>
      </div>

      <div className="flex items-center gap-1 text-xs text-gray-400">
        <Clock className="h-4 w-4" />
        <span>{time}</span>
      </div>
    </div>
  );
};

export default ApplicationDashBoardCard;
