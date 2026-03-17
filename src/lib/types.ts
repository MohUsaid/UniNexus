export type Role = 'Student' | 'Office Staff' | 'Hostel Admin' | 'Transport Admin' | 'Super Admin';

export interface User {
  id: string;
  username: string;
  name: string;
  role: Role;
  avatar?: string;
  email?: string;
  course?: string;
  semester?: string;
  attendance?: number;
  cgpa?: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  priority: 'High' | 'Medium' | 'Low';
  timestamp: string;
  isRead: boolean;
}

export interface FeeRecord {
  type: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  dueDate: string;
}

export interface ServiceRequest {
  id: string;
  type: 'Bonafide Certificate' | 'ID Card Reissue' | 'Fee Extension' | 'Hostel Leave' | 'Bus Pass Renewal' | 'IT / Portal Support';
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Rejected';
  timestamp: string;
  remarks?: string;
}

export interface Grievance {
  id: string;
  category: 'Hostel' | 'Transport' | 'Office Services';
  status: 'Open' | 'In Progress' | 'Resolved';
  description: string;
  isAnonymous: boolean;
  timestamp: string;
}
