import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/Tasks/TaskCard';
import { motion } from 'framer-motion';
import { Calendar, DollarSign, Clock, CheckCircle } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { tasks, acceptTask, completeTask } = useTasks();

  if (!user || user.role !== 'citizen') {
    return <div>Access denied</div>;
  }

  const userTasks = tasks.filter(task => task.acceptedBy === user.id);
  const completedTasks = userTasks.filter(task => task.status === 'approved');
  const totalEarnings = completedTasks.reduce((sum, task) => sum + task.pay, 0);
  const activeTasks = userTasks.filter(task => ['accepted', 'completed'].includes(task.status));

  const stats = [
    {
      icon: <CheckCircle className="text-green-600" size={24} />,
      label: 'Completed Tasks',
      value: completedTasks.length
    },
    {
      icon: <DollarSign className="text-blue-600" size={24} />,
      label: 'Total Earnings',
      value: `$${totalEarnings}`
    },
    {
      icon: <Clock className="text-yellow-600" size={24} />,
      label: 'Active Tasks',
      value: activeTasks.length
    },
    {
      icon: <Calendar className="text-purple-600" size={24} />,
      label: 'This Month',
      value: completedTasks.filter(task => 
        new Date(task.completedAt || '').getMonth() === new Date().getMonth()
      ).length
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user.name}!
        </h1>
        <p className="text-gray-600">Here''s an overview of your task activity</p>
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

      {/* Active Tasks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-8"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Active Tasks</h2>
        {activeTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={completeTask}
                userRole="citizen"
              />
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <p className="text-gray-600">No active tasks. Browse available tasks to get started!</p>
          </div>
        )}
      </motion.div>

      {/* Recent Completed Tasks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Completions</h2>
        {completedTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedTasks.slice(0, 6).map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                userRole="citizen"
              />
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <p className="text-gray-600">No completed tasks yet. Start by accepting and completing tasks!</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;
