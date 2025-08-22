import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User, Building } from 'lucide-react';

const Navigation: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  if (!user) return null;

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold">
              GovTasks
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {user.role === 'citizen' ? (
              <>
                <Link
                  to="/dashboard"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/dashboard') ? 'bg-blue-700' : 'hover:bg-blue-700'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/tasks"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/tasks') ? 'bg-blue-700' : 'hover:bg-blue-700'
                  }`}
                >
                  Browse Tasks
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/agency-dashboard"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/agency-dashboard') ? 'bg-blue-700' : 'hover:bg-blue-700'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/create-task"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/create-task') ? 'bg-blue-700' : 'hover:bg-blue-700'
                  }`}
                >
                  Create Task
                </Link>
              </>
            )}

            <div className="flex items-center space-x-2">
              {user.role === 'citizen' ? <User size={16} /> : <Building size={16} />}
              <span className="text-sm">{user.name}</span>
            </div>

            <button
              onClick={logout}
              className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
