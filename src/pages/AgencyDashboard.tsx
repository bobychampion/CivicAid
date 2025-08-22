import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/Tasks/TaskCard';
import { motion } from 'framer-motion';
import { Plus, Users, CheckCircle, Clock, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const AgencyDashboard: React.FC = () => {
  const { user } = useAuth();
  const { tasks, approveTask } = useTasks();

  if (!user || user.role !== 'agency') {
    return <div>Access denied</div>;
  }

  // Filter tasks posted by this agency
  const agencyTasks = tasks.filter(task => task.agencyId === user.id);
  const openTasks = agencyTasks.filter(task => task.status === 'open');
  const acceptedTasks = agencyTasks.filter(task => ['accepted', 'in_progress'].includes(task.status));
  const completedTasks = agencyTasks.filter(task => task.status === 'completed');
  const approvedTasks = agencyTasks.filter(task => task.status === 'approved');
  const totalPaid = approvedTasks.reduce((sum, task) => sum + task.pay, 0);

  const stats = [
    {
      icon: <Plus className="text-blue-600" size={24} />,
      label: 'Open Tasks',
      value: openTasks.length
    },
    {
      icon: <Users className="text-yellow-600" size={24} />,
      label: 'In Progress',
      value: acceptedTasks.length
    },
    {
      icon: <Clock className="text-purple-600" size={24} />,
      label: 'Awaiting Approval',
      value: completedTasks.length
    },
    {
      icon: <CheckCircle className="text-green-600" size={24} />,
      label: 'Completed',
      value: approvedTasks.length
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {user.agencyName} Dashboard
            </h1>
            <p className="text-gray-600">Manage your tasks and track citizen engagement</p>
          </div>
          <Link
            to="/create-task"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus size={18} />
            <span>Create Task</span>
          </Link>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-md p-6"
          >
            <div className="flex items-center">
              <div className="mr-4">{stat.icon}</div>
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Total Payments */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-lg shadow-md p-6 mb-8"
      >
        <div className="flex items-center">
          <DollarSign className="text-green-600 mr-4" size={32} />
          <div>
            <p className="text-sm text-gray-600">Total Payments Processed</p>
            <p className="text-3xl font-bold text-gray-900">${totalPaid.toFixed(2)}</p>
          </div>
        </div>
      </motion.div>

      {/* Tasks Awaiting Approval */}
      {completedTasks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Tasks Awaiting Approval</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onApprove={approveTask}
                userRole="agency"
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* All Tasks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6">All Your Tasks</h2>
        {agencyTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agencyTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onApprove={task.status === 'completed' ? approveTask : undefined}
                userRole="agency"
              />
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">No tasks created yet.</p>
            <Link
              to="/create-task"
              className="inline-flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              <Plus size={18} />
              <span>Create Your First Task</span>
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AgencyDashboard;
