import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, BookOpen, Settings, User, GraduationCap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center space-x-3 group">
              <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold gradient-text">Apt X</span>
                <div className="flex items-center space-x-1">
                  <BookOpen className="h-3 w-3 text-indigo-400" />
                  <span className="text-xs text-indigo-300">Professional</span>
                </div>
              </div>
            </Link>
          </div>

          {user && (
            <div className="flex items-center space-x-4">
              <Link
                to="/dashboard"
                className="flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-700/50 transition-all duration-300 group"
              >
                <Settings className="h-4 w-4 group-hover:rotate-90 transition-transform duration-300" />
                <span>Dashboard</span>
              </Link>
              
              <div className="flex items-center space-x-3 px-4 py-2 rounded-xl glass-dark">
                <div className="p-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full">
                  <User className="h-3 w-3 text-white" />
                </div>
                <span className="text-sm text-gray-300">{user.email}</span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-300 group"
              >
                <LogOut className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;