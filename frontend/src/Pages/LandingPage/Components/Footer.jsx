import { Briefcase } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              JobPortal
            </h3>
          </div>

          <p className="text-sm md:text-base text-gray-600 max-w-md">
            Connecting talented professionals with innovative companies
            worldwide. Your career success is our mission.
          </p>

          <div className="pt-4 space-y-1">
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} Time to Program. All rights reserved.
            </p>
            <p className="text-xs text-gray-500">
              Made with ❤️ — Happy Coding
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
