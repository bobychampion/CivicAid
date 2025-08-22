import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/Tasks/TaskCard';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';

const TaskBrowser: React.FC = () => {
  const { user } = useAuth();
  const { tasks, acceptTask } = useTasks();
  const [searchTerm, setSearchTerm] = useState('');
  const [payFilter, setPayFilter] = useState('all');

  if (!user || user.role !== 'citizen') {
    return <div>Access denied</div>;
  }

  // Filter available tasks (not accepted by this user and still open)
  let availableTasks = tasks.filter(task => 
    task.status === 'open' && task.acceptedBy !== user.id
  );

  // Apply search filter
  if (searchTerm) {
    availableTasks = availableTasks.filter(task =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Apply pay filter
  if (payFilter !== 'all') {
    availableTasks = availableTasks.filter(task => {
      switch (payFilter) {
        case 'low': return task.pay < 50;
        case 'medium': return task.pay >= 50 && task.pay <= 100;
        case 'high': return task.pay > 100;
        default: return true;
      }
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Available Tasks</h1>
        <p className="text-gray-600">Browse and accept tasks in your area</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 bg-white rounded-lg shadow-md p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <select
              value={payFilter}
              onChange={(e) => setPayFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 appearance-none"
            >
              <option value="all">All Pay Ranges</option>
              <option value="low">Under $50</option>
              <option value="medium">$50 - $100</option>
              <option value="high">Over $100</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Task Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {availableTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableTasks.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <TaskCard
                  task={task}
                  onAccept={(taskId) => acceptTask(taskId, user.id)}
                  userRole="citizen"
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-12 text-center">
            <p className="text-gray-600 text-lg">
              {searchTerm || payFilter !== 'all' 
                ? 'No tasks match your search criteria. Try adjusting your filters.'
                : 'No tasks available at the moment. Check back later!'}
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default TaskBrowser;
