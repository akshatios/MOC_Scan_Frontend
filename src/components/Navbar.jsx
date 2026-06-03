import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ onMenuClick }) {
  const navigate = useNavigate();
  const [name] = useState(() => localStorage.getItem("name") || "Admin User");
  const [email] = useState(() => localStorage.getItem("email") || "");
  const initials = name.slice(0, 2).toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    navigate("/");
  };

  return (
    <nav className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-10">
      {/* Hamburger – mobile only */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 text-gray-500 hover:text-indigo-600 transition-colors"
        aria-label="Open menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div className="flex items-center gap-3 sm:gap-6 ml-auto">
        <div className="flex items-center gap-3 pl-2 border-l border-gray-100">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
            {initials}
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-bold text-slate-800 leading-tight">
              {name}
            </span>
            <span className="text-[11px] text-slate-400 font-medium">
              {email}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}