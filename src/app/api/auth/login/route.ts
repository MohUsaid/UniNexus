import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/lib/db.json');

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    
    // Read directly from file for real-time check
    if (!fs.existsSync(DB_PATH)) {
      return NextResponse.json({ success: false, message: 'Database not found' }, { status: 500 });
    }

    const dbData = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
    
    // Check administrative users first
    let user = dbData.users.find((u: any) => u.username === username || u.id === username);
    
    // If not found, check student registry
    if (!user && dbData.students) {
      const student = dbData.students.find((s: any) => s.id === username);
      if (student) {
        user = {
          ...student,
          role: 'Student', // Ensure student role is assigned
          username: student.id
        };
      }
    }

    // Hardcoded password 'password' for all users in prototype
    if (user && password === 'password') {
      return NextResponse.json({ 
        success: true, 
        user: {
          id: user.id,
          name: user.name,
          username: user.username || user.id,
          role: user.role,
          email: user.email || '',
          course: user.department || user.course || '',
          semester: user.semester || '',
          attendance: user.attendance || 0,
          cgpa: user.cgpa || 0
        } 
      });
    }

    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
