import { User, Notification, FeeRecord } from './types';

export const mockUsers: User[] = [
  { id: 'student-123', username: 'john_doe', name: 'John Doe', role: 'Student' },
  { id: 'staff-01', username: 'office_jane', name: 'Jane Smith', role: 'Office Staff' },
  { id: 'hostel-01', username: 'hostel_mgr', name: 'Mike Ross', role: 'Hostel Admin' },
  { id: 'transport-01', username: 'transport_mgr', name: 'Sarah Connor', role: 'Transport Admin' },
  { id: 'admin-01', username: 'super_admin', name: 'System Admin', role: 'Super Admin' },
];

export const mockNotifications: Notification[] = [
  { id: '1', title: 'Fee Reminder', message: 'Your Hostel Fee is due by 15th Sept.', priority: 'High', timestamp: '2024-08-30T10:00:00Z', isRead: false },
  { id: '2', title: 'Admission Update', message: 'Your application has been verified.', priority: 'Medium', timestamp: '2024-08-25T14:30:00Z', isRead: true },
];

export const mockAdmissionApplications = [
  { id: 'APP-001', studentName: 'Alice Green', status: 'Pending', docVerified: false },
  { id: 'APP-002', studentName: 'Bob White', status: 'Approved', docVerified: true },
  { id: 'APP-003', studentName: 'Charlie Brown', status: 'Rejected', docVerified: false },
];

export const mockHostelStats = {
  totalRooms: 500,
  availableRooms: 45,
  occupiedRooms: 455,
  pendingFeesCount: 12
};

export const mockTransportStats = {
  routes: 15,
  capacity: 1200,
  assigned: 1150,
  pendingFeesCount: 5
};