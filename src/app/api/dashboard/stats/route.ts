import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/lib/db.json');

export async function GET() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      return NextResponse.json({ error: 'DB not found' }, { status: 500 });
    }
    const db = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));

    const totalUsers = (db.users || []).length;
    const totalStudents = (db.students || []).length;
    const pendingRequests = (db.service_requests || []).filter((r: any) => r.status === 'Under Review').length;
    const totalRevenue = (db.fee_records || [])
      .filter((f: any) => f.status === 'Paid')
      .reduce((sum: number, f: any) => sum + (f.amount || 0), 0);

    const rooms = db.hostel_rooms || [];
    const occupiedCount = rooms.filter((r: any) => r.status === 'Occupied' || r.status === 'Partial').length;
    const hostelOccupancy = rooms.length > 0 ? (occupiedCount / rooms.length) * 100 : 0;

    return NextResponse.json({
      totalUsers,
      totalStudents,
      pendingRequests,
      totalRevenue,
      hostelOccupancy: Math.round(hostelOccupancy),
      systemEfficiency: 94,
      trustIndex: 88
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to aggregate stats' }, { status: 500 });
  }
}
