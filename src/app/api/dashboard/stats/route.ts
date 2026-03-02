
import { NextResponse } from 'next/server';
import db from '@/lib/db.json';

export async function GET() {
  // Aggregate real-time stats from our JSON DB
  const totalUsers = db.users.length;
  const totalStudents = db.students.length;
  const pendingRequests = db.service_requests.filter(r => r.status === 'Under Review').length;
  const totalRevenue = db.fee_records
    .filter(f => f.status === 'Paid')
    .reduce((sum, f) => sum + f.amount, 0);

  const hostelOccupancy = (db.students.filter(s => s.services.hostel).length / 500) * 100;

  return NextResponse.json({
    totalUsers,
    totalStudents,
    pendingRequests,
    totalRevenue,
    hostelOccupancy: hostelOccupancy.toFixed(1),
    systemEfficiency: 94,
    trustIndex: 88
  });
}
