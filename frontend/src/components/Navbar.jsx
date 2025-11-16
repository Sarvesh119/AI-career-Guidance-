import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import DarkModeToggle from "./DarkModeToggle"; // 🌙 import the toggle

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md transition-all duration-300">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo / Title */}
        <Link
          to="/"
          className="font-extrabold text-xl text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          🎓 AI Career Guidance
        </Link>

        {/* Links & Buttons */}
        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <span className="text-sm text-gray-800 dark:text-gray-200">
                Hi, {user.name}
              </span>
              <button
                onClick={logout}
                className="px-3 py-1 rounded-md text-sm font-medium bg-red-500 hover:bg-red-600 text-white transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:underline"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:underline"
              >
                Register
              </Link>
            </>
          )}

          {/* 🌙 Dark Mode Button */}
          <DarkModeToggle />
        </div>
      </div>
    </nav>
  );
}
