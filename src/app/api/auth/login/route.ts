import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/lib/db.json');

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    
    if (!fs.existsSync(DB_PATH)) {
      return NextResponse.json({ success: false, message: 'Database not found' }, { status: 500 });
    }

    const dbData = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
    
    // Normalize input
    const loginId = (username || '').trim();
    if (!loginId) {
      return NextResponse.json({ success: false, message: 'Identity required' }, { status: 400 });
    }
    
    // Check registry for user
    const user = (dbData.users || []).find((u: any) => 
      u.username?.toLowerCase() === loginId.toLowerCase() || 
      u.id?.toLowerCase() === loginId.toLowerCase() ||
      u.name?.toLowerCase() === loginId.toLowerCase()
    );
    
    // Fallback search in students if not in users
    let finalUser = user;
    if (!finalUser) {
      const student = (dbData.students || []).find((s: any) => 
        s.username?.toLowerCase() === loginId.toLowerCase() ||
        s.id?.toLowerCase() === loginId.toLowerCase() ||
        s.name?.toLowerCase() === loginId.toLowerCase() ||
        s.email?.toLowerCase() === loginId.toLowerCase()
      );
      if (student) {
        finalUser = { ...student, role: 'Student', username: student.username || student.id };
      }
    }

    // New security key 'pass123'
    if (finalUser && password === 'pass123') {
      // Find full student profile for additional dashboard metrics
      const studentProfile = (dbData.students || []).find((s: any) => s.id === finalUser.id);
      
      return NextResponse.json({ 
        success: true, 
        user: {
          id: finalUser.id,
          name: finalUser.name || 'User',
          username: finalUser.username || finalUser.id,
          role: finalUser.role || 'User',
          email: finalUser.email || '',
          course: studentProfile?.department || finalUser.department || 'Institutional Administration',
          semester: studentProfile?.semester || 'Academic Year 2024-25',
          attendance: studentProfile?.attendance || 0,
          cgpa: studentProfile?.cgpa || 0,
          contact: studentProfile?.contact || finalUser.contact || '',
          services: studentProfile?.services || { hostel: false, transport: false, fees: true }
        } 
      });
    }

    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json({ success: false, message: 'Server error during authentication' }, { status: 500 });
  }
}
