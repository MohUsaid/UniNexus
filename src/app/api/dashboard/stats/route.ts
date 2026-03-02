
import { NextResponse } from 'next/server';
import db from '@/lib/db.json';

export async function GET() {
  // Aggregate real-time stats from our JSON DB abstraction
  const totalUsers = db.users.length;
  const totalStudents = db.students.length;
  const pendingRequests = db.service_requests.filter(r => r.status === 'Under Review').length;
  const totalRevenue = db.fee_records
    .filter(f => f.status === 'Paid')
    .reduce((sum, f) => sum + f.amount, 0);

  const hostelOccupancy = (db.hostel_rooms.filter(r => r.status === 'Occupied' || r.status === 'Partial').length / db.hostel_rooms.length) * 100;

  return NextResponse.json({
    totalUsers,
    totalStudents,
    pendingRequests,
    totalRevenue,
    hostelOccupancy: Math.round(hostelOccupancy),
    systemEfficiency: 94,
    trustIndex: 88
  });
}
