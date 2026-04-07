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
  services?: {
    hostel: boolean;
    transport: boolean;
    fees: boolean;
  };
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
  id: string;
  studentId: string;
  type: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  dueDate: string;
  date?: string;
  paymentMethod?: 'UPI' | 'Card' | 'Net Banking';
  paidDate?: string;
}

export interface ServiceRequest {
  id: string;
  studentId: string;
  type: 'Bonafide Certificate' | 'ID Card Reissue' | 'Fee Extension' | 'Hostel Leave' | 'Bus Pass Renewal' | 'IT / Portal Support';
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Rejected';
  timestamp: string;
  remarks?: string;
  priority?: string;
}

export interface TransportRequest {
  id: string;
  studentId: string;
  studentName: string;
  type: 'Boarding Point Change' | 'Route Change' | 'New Service' | 'Cancel Transport';
  details: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  timestamp: string;
  adminRemarks?: string;
}

export interface Grievance {
  id: string;
  studentId: string;
  studentName?: string;
  category: 'Hostel' | 'Transport' | 'Office Services';
  status: 'Open' | 'In Progress' | 'Resolved';
  description: string;
  isAnonymous: boolean;
  timestamp: string;
}
