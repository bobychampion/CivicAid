import React from 'react';
import { Task } from '../../types';
import { Clock, MapPin, DollarSign, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface TaskCardProps {
  task: Task;
  onAccept?: (taskId: string) => void;
  onComplete?: (taskId: string) => void;
  onApprove?: (taskId: string) => void;
  userRole: 'citizen' | 'agency';
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onAccept, onComplete, onApprove, userRole }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-800';
      case 'accepted': return 'bg-blue-100 text-blue-800';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-purple-100 text-purple-800';
      case 'approved': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'unpaid': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
        <div className="flex flex-col space-y-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
            {task.status.charAt(0).toUpperCase() + task.status.slice(1).replace('_', ' ')}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(task.paymentStatus)}`}>
            {task.paymentStatus.charAt(0).toUpperCase() + task.paymentStatus.slice(1)}
          </span>
        </div>
      </div>

      <p className="text-gray-600 mb-4">{task.description}</p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin size={16} className="mr-2" />
          {task.location}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <DollarSign size={16} className="mr-2" />
          ${task.pay}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Clock size={16} className="mr-2" />
          {task.estimatedTime} minutes
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Requirements:</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          {task.requirements.map((req, index) => (
            <li key={index} className="flex items-center">
              <CheckCircle size={12} className="mr-2 text-green-500" />
              {req}
            </li>
          ))}
        </ul>
      </div>

      <div className="text-sm text-gray-500 mb-4">
        Posted by: {task.agencyName}
      </div>

      {/* Action buttons based on role and status */}
      {userRole === 'citizen' && (
        <>
          {task.status === 'open' && onAccept && (
            <button
              onClick={() => onAccept(task.id)}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
              Accept Task
            </button>
          )}
          {task.status === 'accepted' && onComplete && (
            <div className="space-y-2">
              <button
                onClick={() => onComplete(task.id)}
                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <AlertCircle size={16} className="mr-2" />
                Mark as Completed
              </button>
              <p className="text-xs text-gray-500 text-center">
                Click when you arrive and complete the task
              </p>
            </div>
          )}
        </>
      )}

      {userRole === 'agency' && (
        <>
          {task.status === 'completed' && onApprove && (
            <button
              onClick={() => onApprove(task.id)}
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
            >
              Approve & Process Payment
            </button>
          )}
          {task.acceptedBy && (
            <div className="text-sm text-gray-500">
              Accepted by citizen ID: {task.acceptedBy}
            </div>
          )}
        </>
      )}
    </motion.div>
  );
};

export default TaskCard;
