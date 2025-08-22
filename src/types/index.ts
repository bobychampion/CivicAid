export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'citizen' | 'agency';
  agencyName?: string;
  createdAt: string;
  nin?: string; // National Identification Number
  verificationStatus: 'pending' | 'verified' | 'rejected';
  points: number;
  badges: Badge[];
  level: number;
  totalEarnings: number;
  tasksCompleted: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  location: string;
  coordinates?: { lat: number; lng: number };
  pay: number;
  estimatedTime: number; // in minutes
  requirements: string[];
  agencyId: string;
  agencyName: string;
  status: 'open' | 'accepted' | 'in_progress' | 'completed' | 'approved';
  createdAt: string;
  acceptedBy?: string;
  acceptedAt?: string;
  completedAt?: string;
  approvedAt?: string;
  paymentStatus: 'pending' | 'processing' | 'paid' | 'failed';
  qrCode?: string;
  gpsVerified?: boolean;
  supervisorApproval?: boolean;
  category: string;
  priority: 'low' | 'medium' | 'high';
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  earnedAt: string;
}

export interface Analytics {
  totalTasks: number;
  completedTasks: number;
  totalPayouts: number;
  averageCompletionTime: number;
  topPerformers: CitizenPerformance[];
  monthlyStats: MonthlyStats[];
}

export interface CitizenPerformance {
  citizenId: string;
  citizenName: string;
  tasksCompleted: number;
  totalEarnings: number;
  averageRating: number;
  points: number;
}

export interface MonthlyStats {
  month: string;
  tasksCreated: number;
  tasksCompleted: number;
  totalPayouts: number;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  paymentMethod: 'paystack' | 'flutterwave';
  citizenId: string;
  taskId: string;
}

export interface TaskApplication {
  id: string;
  taskId: string;
  citizenId: string;
  citizenName: string;
  appliedAt: string;
  status: 'pending' | 'accepted' | 'rejected';
}
