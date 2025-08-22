import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../hooks/useTasks';
import CreateTaskForm from '../components/Tasks/CreateTaskForm';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const CreateTask: React.FC = () => {
  const { user } = useAuth();
  const { createTask } = useTasks();
  const navigate = useNavigate();

  if (!user || user.role !== 'agency') {
    return <div>Access denied</div>;
  }

  const handleTaskCreate = (taskData: any) => {
    createTask(taskData);
    navigate('/agency-dashboard');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Task</h1>
        <p className="text-gray-600">Post a micro-task for citizens to complete</p>
      </motion.div>

      <CreateTaskForm
        onSubmit={handleTaskCreate}
        agencyId={user.id}
        agencyName={user.agencyName || user.name}
      />
    </div>
  );
};

export default CreateTask;
