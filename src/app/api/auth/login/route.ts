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
    
    // Check student registry first
    const student = (dbData.students || []).find((s: any) => 
      s.id?.toLowerCase() === loginId.toLowerCase() || 
      s.email?.toLowerCase() === loginId.toLowerCase()
    );
    
    let user;

    if (student) {
      user = {
        ...student,
        role: 'Student', 
        username: student.id
      };
    } else {
      // Fallback to administrative users registry
      user = (dbData.users || []).find((u: any) => 
        u.username?.toLowerCase() === loginId.toLowerCase() || 
        u.id?.toLowerCase() === loginId.toLowerCase()
      );
    }

    // Hardcoded password 'password' for all users in prototype
    if (user && password === 'password') {
      return NextResponse.json({ 
        success: true, 
        user: {
          id: user.id,
          name: user.name || 'User',
          username: user.username || user.id,
          role: user.role || (student ? 'Student' : 'User'),
          email: user.email || '',
          course: user.department || user.course || 'Institutional Administration',
          semester: user.semester || 'Academic Year 2024-25',
          attendance: user.attendance || 0,
          cgpa: user.cgpa || 0,
          contact: user.contact || ''
        } 
      });
    }

    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json({ success: false, message: 'Server error during authentication' }, { status: 500 });
  }
}
