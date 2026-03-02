
import { NextResponse } from 'next/server';
import db from '@/lib/db.json';

type EntityName = keyof typeof db;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ entity: string }> }
) {
  const { entity } = await params;
  const entityName = entity as EntityName;

  if (!db[entityName]) {
    return NextResponse.json({ error: 'Entity not found' }, { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  let data = [...(db[entityName] as any[])];

  // Simple filtering
  searchParams.forEach((value, key) => {
    if (key !== 'all' && key !== 't') {
      data = data.filter(item => 
        String(item[key] || '').toLowerCase().includes(value.toLowerCase())
      );
    }
  });

  return NextResponse.json(data);
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ entity: string }> }
) {
  const { entity } = await params;
  const entityName = entity as EntityName;
  const newData = await request.json();

  if (!db[entityName]) {
    return NextResponse.json({ error: 'Entity not found' }, { status: 404 });
  }

  // Simulate persistent update
  return NextResponse.json({ 
    success: true, 
    message: `${entityName} operation successful via API abstraction`,
    data: newData 
  });
}
