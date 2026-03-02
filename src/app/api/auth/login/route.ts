
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/lib/db.json');

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    
    // Read directly from file for real-time check
    const dbData = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
    const user = dbData.users.find((u: any) => u.username === username || u.id === username);

    // Hardcoded password 'password' for all users in prototype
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
