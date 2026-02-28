import { User, Notification, ServiceRequest, Grievance } from './types';

export const mockUsers: User[] = [
  { 
    id: 'student-123', 
    username: 'john_doe', 
    name: 'John Doe', 
    role: 'Student',
    email: 'john.doe@uninexus.edu',
    course: 'B.Tech Computer Science',
    semester: '5th Semester',
    attendance: 85,
    cgpa: 3.8
  },
  { 
    id: 'student-456', 
    username: 'jane_wilson', 
    name: 'Jane Wilson', 
    role: 'Student',
    email: 'jane.w@uninexus.edu',
    course: 'B.Sc Physics',
    semester: '1st Semester',
    attendance: 92,
    cgpa: 3.9
  },
  { id: 'staff-01', username: 'office_jane', name: 'Jane Smith', role: 'Office Staff' },
  { id: 'hostel-01', username: 'hostel_mgr', name: 'Mike Ross', role: 'Hostel Admin' },
  { id: 'transport-01', username: 'transport_mgr', name: 'Sarah Connor', role: 'Transport Admin' },
  { id: 'admin-01', username: 'super_admin', name: 'System Admin', role: 'Super Admin' },
];

export const mockNotifications: Notification[] = [
  { id: '1', title: 'Fee Reminder', message: 'Your Hostel Fee is due by 15th Sept.', priority: 'High', timestamp: '2024-08-30T10:00:00Z', isRead: false },
  { id: '2', title: 'Admission Update', message: 'Your application has been verified.', priority: 'Medium', timestamp: '2024-08-25T14:30:00Z', isRead: true },
];

export const studentSpecificData: Record<string, any> = {
  'student-123': {
    hostel: { room: 'B-201', building: 'Boys Hostel A', type: 'Shared' },
    transport: { route: 'Route 3', bus: 'BUS-007', stop: 'Main Street' },
    courses: [
      { name: 'Data Structures', code: 'CS301', grade: 'A' },
      { name: 'Operating Systems', code: 'CS302', grade: 'A-' },
      { name: 'Database Systems', code: 'CS303', grade: 'B+' },
    ]
  },
  'student-456': {
    hostel: { room: 'G-105', building: 'Girls Hostel B', type: 'Single' },
    transport: { route: 'Route 1', bus: 'BUS-102', stop: 'City Center' },
    courses: [
      { name: 'Classical Mechanics', code: 'PH101', grade: 'A' },
      { name: 'Calculus I', code: 'MA101', grade: 'A' },
      { name: 'Optics', code: 'PH102', grade: 'A-' },
    ]
  }
};

export const mockServiceRequests: ServiceRequest[] = [
  { id: 'REQ-001', type: 'Bonafide Certificate', status: 'Approved', timestamp: '2024-08-28T09:00:00Z', remarks: 'For passport application' },
  { id: 'REQ-002', type: 'Hostel Leave', status: 'Under Review', timestamp: '2024-08-31T14:20:00Z', remarks: 'Weekend trip home' },
];

export const mockGrievances: Grievance[] = [
  { id: 'GRV-101', category: 'Hostel', status: 'In Progress', description: 'Water heater in Wing B floor 2 not working.', isAnonymous: false, timestamp: '2024-08-29T11:15:00Z' },
  { id: 'GRV-102', category: 'Transport', status: 'Resolved', description: 'Bus was 20 mins late at Green Valley stop.', isAnonymous: true, timestamp: '2024-08-20T08:10:00Z' },
];
