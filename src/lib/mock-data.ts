
import { User, Notification, ServiceRequest, Grievance } from './types';

export const mockUsers: User[] = [
  { 
    id: 'student-123', 
    username: 'bobby_t', 
    name: 'Bobby', 
    role: 'Student',
    email: 'bobby@uninexus.edu',
    course: 'B.Tech Computer Science',
    semester: '5th Semester',
    attendance: 88,
    cgpa: 3.7
  },
  { 
    id: 'student-456', 
    username: 'mike_h', 
    name: 'Mike', 
    role: 'Student',
    email: 'mike@uninexus.edu',
    course: 'B.Sc Physics',
    semester: '1st Semester',
    attendance: 95,
    cgpa: 3.9
  },
  { 
    id: 'student-789', 
    username: 'sarah_w', 
    name: 'Sarah', 
    role: 'Student',
    email: 'sarah@uninexus.edu',
    course: 'MBA Marketing',
    semester: '3rd Semester',
    attendance: 92,
    cgpa: 3.8
  },
  { id: 'staff-01', username: 'office_jane', name: 'Jane Smith', role: 'Office Staff' },
  { id: 'hostel-01', username: 'hostel_mgr', name: 'Mike Ross', role: 'Hostel Admin' },
  { id: 'transport-01', username: 'transport_mgr', name: 'Sarah Connor', role: 'Transport Admin' },
  { id: 'admin-01', username: 'super_admin', name: 'System Admin', role: 'Super Admin' },
];

export const mockNotifications: Notification[] = [
  { id: 'sys-1', title: 'FEE SETTLEMENT ALERT', message: 'Semester III tuition node requires immediate settlement to avoid registry lock.', priority: 'High', timestamp: new Date().toISOString(), isRead: false },
  { id: 'sys-2', title: 'LIBRARY NODE UPDATE', message: 'Global library access extended to 24/7 for mid-term simulation week.', priority: 'Medium', timestamp: new Date(Date.now() - 86400000).toISOString(), isRead: true },
  { id: 'sys-3', title: 'FLEET CORRIDOR SYNC', message: 'Route 07 GPS node is now live. Track transit parameters via Fleet Hub.', priority: 'Low', timestamp: new Date(Date.now() - 172800000).toISOString(), isRead: true },
];

export const studentSpecificData: Record<string, any> = {
  'student-123': {
    hostel: null, // Bobby: No Hostel
    transport: { route: 'Route 3 (Gudiyatham)', bus: 'BUS-007', stop: 'Pallikonda' },
    courses: [
      { name: 'Data Structures', code: 'CS301', grade: 'A' },
      { name: 'Operating Systems', code: 'CS302', grade: 'A-' },
    ]
  },
  'student-456': {
    hostel: { room: 'G-105', building: 'Hostel B', type: 'Single' },
    transport: null, // Mike: No Transport
    courses: [
      { name: 'Classical Mechanics', code: 'PH101', grade: 'A' },
      { name: 'Calculus I', code: 'MA101', grade: 'A' },
    ]
  },
  'student-789': {
    hostel: { room: 'A-102', building: 'Hostel A', type: 'Shared' },
    transport: { route: 'Route 1 (Vellore Local)', bus: 'BUS-101', stop: 'Katpadi Junction' },
    courses: [
      { name: 'Marketing Management', code: 'MG101', grade: 'A+' },
      { name: 'Business Ethics', code: 'MG102', grade: 'A' },
    ]
  }
};

export const mockServiceRequests: ServiceRequest[] = [
  { id: 'REQ-001', type: 'Bonafide Certificate', status: 'Approved', timestamp: '2024-08-28T09:00:00Z', remarks: 'For bank loan' },
  { id: 'REQ-002', type: 'ID Card Reissue', status: 'Under Review', timestamp: '2024-08-31T14:20:00Z', remarks: 'Lost in library' },
];

export const mockGrievances: Grievance[] = [
  { id: 'GRV-101', category: 'Office Services', status: 'In Progress', description: 'Fee portal showing wrong outstanding amount.', isAnonymous: false, timestamp: '2024-08-29T11:15:00Z' },
  { id: 'GRV-102', category: 'Transport', status: 'Resolved', description: 'Bus Route 3 delayed by 15 minutes yesterday.', isAnonymous: true, timestamp: '2024-08-20T08:10:00Z' },
];
