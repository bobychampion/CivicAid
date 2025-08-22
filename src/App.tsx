import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navigation from './components/Layout/Navigation';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import TaskBrowser from './pages/TaskBrowser';
import AgencyDashboard from './pages/AgencyDashboard';
import CreateTask from './pages/CreateTask';

const AppRoutes: React.FC = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navigation />
      <Routes>
        {user.role === 'citizen' ? (
          <>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tasks" element={<TaskBrowser />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </>
        ) : (
          <>
            <Route path="/agency-dashboard" element={<AgencyDashboard />} />
            <Route path="/create-task" element={<CreateTask />} />
            <Route path="/" element={<Navigate to="/agency-dashboard" replace />} />
          </>
        )}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;
