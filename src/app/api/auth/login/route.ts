
import { NextResponse } from 'next/server';
import db from '@/lib/db.json';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    
    // In this dynamic mock, we search the JSON DB
    const user = db.users.find(u => u.username === username || u.id === username);

    // Hardcoded password check for prototype purposes
    if (user && password === 'password') {
      return NextResponse.json({ 
        success: true, 
        user: {
          id: user.id,
          name: user.name,
          username: user.username,
          role: user.role,
          email: user.email || '',
          course: user.course || '',
          semester: user.semester || '',
          attendance: user.attendance,
          cgpa: user.cgpa
        } 
      });
    }

    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
