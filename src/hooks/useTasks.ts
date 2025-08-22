import { useState, useEffect } from 'react';
import { Task } from '../types';
import { faker } from '@faker-js/faker';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const generateMockTasks = (): Task[] => {
      const taskTitles = [
        'Community Garden Maintenance',
        'Public Park Cleanup',
        'Street Art Documentation',
        'Senior Assistance Program',
        'Environmental Survey',
        'Traffic Count Assessment',
        'Community Event Setup',
        'Public Space Inspection',
        'Neighborhood Watch Setup',
        'Local Business Survey',
        'Public Transportation Feedback',
        'Municipal Building Cleaning',
        'Road Condition Survey',
        'Public Safety Audit',
        'Waste Management Check'
      ];

      const agencies = [
        'Parks & Recreation',
        'Public Works',
        'Environmental Services',
        'Community Development',
        'Transportation Department',
        'Social Services'
      ];

      const categories = [
        'Environment',
        'Community',
        'Infrastructure',
        'Safety',
        'Transportation',
        'Social Services'
      ];

      const requirements = [
        'Must be 18 or older',
        'Valid ID required',
        'Physical fitness required',
        'Own transportation preferred',
        'Background check required',
        'Basic English proficiency',
        'Smartphone with camera',
        'Safety equipment provided'
      ];

      return Array.from({ length: 15 }, (_, index) => {
        const randomTitle = taskTitles[index % taskTitles.length];
        const randomAgency = agencies[index % agencies.length];
        const randomCategory = categories[index % categories.length];
        const randomRequirements = requirements.slice(0, Math.floor(Math.random() * 3) + 1);
        
        return {
          id: `task_${index + 1}`,
          title: randomTitle,
          description: `Complete ${randomTitle.toLowerCase()} in the designated area. This task involves community service and helps maintain our local infrastructure.`,
          location: `${faker.location.streetAddress()}, ${faker.location.city()}`,
          coordinates: {
            lat: parseFloat((40.7128 + (Math.random() - 0.5) * 0.1).toFixed(6)),
            lng: parseFloat((-74.0060 + (Math.random() - 0.5) * 0.1).toFixed(6))
          },
          pay: Math.floor(Math.random() * 125) + 25,
          estimatedTime: Math.floor(Math.random() * 210) + 30,
          requirements: randomRequirements,
          agencyId: `agency_${(index % 6) + 1}`,
          agencyName: randomAgency,
          status: ['open', 'accepted', 'completed', 'approved'][Math.floor(Math.random() * 4)] as Task['status'],
          createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
          paymentStatus: ['pending', 'paid', 'processing'][Math.floor(Math.random() * 3)] as Task['paymentStatus'],
          category: randomCategory,
          priority: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as Task['priority'],
          qrCode: `QR_${index + 1}_${Date.now()}`,
          gpsVerified: Math.random() > 0.5,
          supervisorApproval: Math.random() > 0.7
        };
      });
    };

    const loadTasks = () => {
      const timeoutId = window.setTimeout(() => {
        try {
          setTasks(generateMockTasks());
          setIsLoading(false);
        } catch (error) {
          console.error('Error generating tasks:', error);
          setTasks([]);
          setIsLoading(false);
        }
      }, 500);

      return () => {
        window.clearTimeout(timeoutId);
      };
    };

    const cleanup = loadTasks();
    return cleanup;
  }, []);

  const createTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'status' | 'paymentStatus'>) => {
    try {
      const newTask: Task = {
        ...taskData,
        id: `task_${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'open',
        paymentStatus: 'pending',
        qrCode: `QR_${Date.now()}`,
        gpsVerified: false,
        supervisorApproval: false
      };
      setTasks(prev => [newTask, ...prev]);
      return newTask;
    } catch (error) {
      console.error('Error creating task:', error);
      return null;
    }
  };

  const acceptTask = (taskId: string, citizenId: string) => {
    try {
      setTasks(prev => prev.map(task => 
        task.id === taskId 
          ? { ...task, status: 'accepted', acceptedBy: citizenId, acceptedAt: new Date().toISOString() }
          : task
      ));
    } catch (error) {
      console.error('Error accepting task:', error);
    }
  };

  const completeTask = (taskId: string, gpsVerified: boolean = false) => {
    try {
      setTasks(prev => prev.map(task => 
        task.id === taskId 
          ? { 
              ...task, 
              status: 'completed', 
              completedAt: new Date().toISOString(),
              gpsVerified 
            }
          : task
      ));
    } catch (error) {
      console.error('Error completing task:', error);
    }
  };

  const approveTask = (taskId: string) => {
    try {
      setTasks(prev => prev.map(task => 
        task.id === taskId 
          ? { 
              ...task, 
              status: 'approved', 
              approvedAt: new Date().toISOString(),
              paymentStatus: 'processing',
              supervisorApproval: true
            }
          : task
      ));
    } catch (error) {
      console.error('Error approving task:', error);
    }
  };

  const processPayment = (taskId: string, paymentMethod: 'paystack' | 'flutterwave') => {
    try {
      // Simulate payment processing
      setTasks(prev => prev.map(task => 
        task.id === taskId 
          ? { ...task, paymentStatus: 'processing' }
          : task
      ));

      // Simulate payment completion after 2 seconds
      window.setTimeout(() => {
        setTasks(prev => prev.map(task => 
          task.id === taskId 
            ? { ...task, paymentStatus: 'paid' }
            : task
        ));
      }, 2000);
    } catch (error) {
      console.error('Error processing payment:', error);
    }
  };

  return {
    tasks,
    isLoading,
    createTask,
    acceptTask,
    completeTask,
    approveTask,
    processPayment
  };
};
