import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Badge } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'citizen' | 'agency') => Promise<boolean>;
  register: (userData: Omit<User, 'id' | 'createdAt'>) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Default badges for new users
const defaultBadges: Badge[] = [
  {
    id: 'welcome',
    name: 'Welcome Badge',
    description: 'Joined the GovTasks community',
    icon: '🎉',
    color: 'bg-blue-100 text-blue-800',
    earnedAt: new Date().toISOString()
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('govtasks_user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        // Ensure user has new Phase 2 fields
        const updatedUser = {
          ...parsedUser,
          verificationStatus: parsedUser.verificationStatus || 'pending',
          points: parsedUser.points || 0,
          badges: parsedUser.badges || defaultBadges,
          level: parsedUser.level || 1,
          totalEarnings: parsedUser.totalEarnings || 0,
          tasksCompleted: parsedUser.tasksCompleted || 0
        };
        setUser(updatedUser);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('govtasks_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, role: 'citizen' | 'agency'): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      await new Promise<void>((resolve) => {
        const timeoutId = window.setTimeout(() => {
          resolve();
        }, 1000);
        
        return () => {
          window.clearTimeout(timeoutId);
        };
      });
      
      const mockUser: User = {
        id: `user_${Date.now()}`,
        name: role === 'citizen' ? 'John Doe' : 'City Planning Department',
        email,
        phone: '+1-555-0123',
        role,
        agencyName: role === 'agency' ? 'City Planning Department' : undefined,
        createdAt: new Date().toISOString(),
        nin: role === 'citizen' ? undefined : undefined,
        verificationStatus: 'verified',
        points: role === 'citizen' ? 150 : 0,
        badges: role === 'citizen' ? [...defaultBadges] : [],
        level: role === 'citizen' ? 2 : 1,
        totalEarnings: role === 'citizen' ? 350 : 0,
        tasksCompleted: role === 'citizen' ? 7 : 0
      };
      
      setUser(mockUser);
      localStorage.setItem('govtasks_user', JSON.stringify(mockUser));
      setIsLoading(false);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const register = async (userData: Omit<User, 'id' | 'createdAt'>): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      await new Promise<void>((resolve) => {
        const timeoutId = window.setTimeout(() => {
          resolve();
        }, 1000);
        
        return () => {
          window.clearTimeout(timeoutId);
        };
      });
      
      const newUser: User = {
        ...userData,
        id: `user_${Date.now()}`,
        createdAt: new Date().toISOString(),
        verificationStatus: 'pending',
        points: 0,
        badges: userData.role === 'citizen' ? [...defaultBadges] : [],
        level: 1,
        totalEarnings: 0,
        tasksCompleted: 0
      };
      
      setUser(newUser);
      localStorage.setItem('govtasks_user', JSON.stringify(newUser));
      setIsLoading(false);
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('govtasks_user', JSON.stringify(updatedUser));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('govtasks_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
