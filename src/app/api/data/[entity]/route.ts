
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

  // Support basic search/filtering via query params
  const { searchParams } = new URL(request.url);
  let data = [...db[entity]] as any[];

  searchParams.forEach((value, key) => {
    data = data.filter(item => String(item[key]).toLowerCase().includes(value.toLowerCase()));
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

  // In a real backend, we would write to the DB here.
  // For this prototype, we simulate a successful persistence.
  return NextResponse.json({ 
    success: true, 
    message: `${entity} updated successfully`,
    data: newData 
  });
}
