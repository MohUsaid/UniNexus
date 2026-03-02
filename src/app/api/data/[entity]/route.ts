
import { NextResponse } from 'next/server';
import db from '@/lib/db.json';

type EntityName = keyof typeof db;

export async function GET(
  request: Request,
  { params }: { params: { entity: string } }
) {
  const entity = (await params).entity as EntityName;

  if (!db[entity]) {
    return NextResponse.json({ error: 'Entity not found' }, { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  let data = [...db[entity]] as any[];

  // Basic filtering based on query params
  searchParams.forEach((value, key) => {
    if (key !== 'all') { // Skip 'all' flag
      data = data.filter(item => 
        String(item[key] || '').toLowerCase().includes(value.toLowerCase())
      );
    }
  });

  return NextResponse.json(data);
}

export async function POST(
  request: Request,
  { params }: { params: { entity: string } }
) {
  const entity = (await params).entity as EntityName;
  const newData = await request.json();

  if (!db[entity]) {
    return NextResponse.json({ error: 'Entity not found' }, { status: 404 });
  }

  // Simulation: In a real app, you'd write to the file or DB here.
  return NextResponse.json({ 
    success: true, 
    message: `${entity} updated successfully`,
    data: newData 
  });
}
