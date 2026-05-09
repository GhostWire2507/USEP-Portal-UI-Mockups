import { Outlet, Link, useLocation } from "react-router";
import { Bell, Search, GraduationCap, Moon, Sun } from "lucide-react";
import { useDarkMode } from "../contexts/DarkModeContext";

export function Layout() {
  const location = useLocation();
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
      {/* Top Navbar */}
      <nav className={`${isDarkMode ? 'bg-[#1E293B] border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-50`}>
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#1E3A8A] to-[#6D28D9] rounded-lg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className={`font-semibold text-xl ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>USEP Portal</span>
          </Link>

          {/* Center Search */}
          <div className="flex-1 max-w-2xl mx-8 hidden lg:block">
            <div className="relative">
              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
              <input
                type="text"
                placeholder="Search events, resources, announcements..."
                className={`w-full pl-12 pr-4 py-2.5 ${isDarkMode ? 'bg-[#334155] border-gray-600 text-white placeholder-gray-400' : 'bg-gray-50 border-gray-200'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent`}
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className={`p-2 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded-lg transition-colors`}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>
            <button className={`relative p-2 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded-lg transition-colors`}>
              <Bell className={`w-5 h-5 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-[#6D28D9] to-[#1E3A8A] rounded-full flex items-center justify-center text-white font-medium">
              JD
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-[1600px] mx-auto px-6">
          <div className={`flex gap-1 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} overflow-x-auto`}>
            <Link
              to="/"
              className={`px-4 py-3 font-medium text-sm relative whitespace-nowrap ${
                location.pathname === "/"
                  ? `${isDarkMode ? 'text-blue-400' : 'text-[#1E3A8A]'} border-b-2 ${isDarkMode ? 'border-blue-400' : 'border-[#1E3A8A]'}`
                  : `${isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/grievance"
              className={`px-4 py-3 font-medium text-sm relative whitespace-nowrap ${
                location.pathname === "/grievance"
                  ? `${isDarkMode ? 'text-blue-400' : 'text-[#1E3A8A]'} border-b-2 ${isDarkMode ? 'border-blue-400' : 'border-[#1E3A8A]'}`
                  : `${isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`
              }`}
            >
              Grievance Portal
            </Link>
            <Link
              to="/recognition"
              className={`px-4 py-3 font-medium text-sm relative whitespace-nowrap ${
                location.pathname === "/recognition"
                  ? `${isDarkMode ? 'text-blue-400' : 'text-[#1E3A8A]'} border-b-2 ${isDarkMode ? 'border-blue-400' : 'border-[#1E3A8A]'}`
                  : `${isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`
              }`}
            >
              Recognition Wall
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <Outlet />
    </div>
  );
}
