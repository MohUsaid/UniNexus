import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/lib/db.json');

function getDb() {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading DB:', error);
    return {};
  }
}

function saveDb(data: any) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error saving DB:', error);
    return false;
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ entity: string }> }
) {
  const { entity } = await params;
  const db = getDb();
  const entityName = entity as keyof typeof db;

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
  const db = getDb();
  const entityName = entity as keyof typeof db;
  const newData = await request.json();

  if (!db[entityName]) {
    return NextResponse.json({ error: 'Entity not found' }, { status: 404 });
  }

  const collection = db[entityName] as any[];
  const index = collection.findIndex((item: any) => item.id === newData.id);
  
  if (index !== -1) {
    // Update existing
    collection[index] = { ...collection[index], ...newData };
  } else {
    // Create new
    collection.push(newData);
  }

  const success = saveDb(db);

  if (success) {
    return NextResponse.json({ 
      success: true, 
      message: `${entityName} updated successfully`,
      data: newData 
    });
  } else {
    return NextResponse.json({ error: 'Failed to write to database' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ entity: string }> }
) {
  const { entity } = await params;
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 });
  }

  const db = getDb();
  const entityName = entity as keyof typeof db;

  if (!db[entityName]) {
    return NextResponse.json({ error: 'Entity not found' }, { status: 404 });
  }

  const initialLength = (db[entityName] as any[]).length;
  db[entityName] = (db[entityName] as any[]).filter((item: any) => item.id !== id);

  if ((db[entityName] as any[]).length === initialLength) {
    return NextResponse.json({ error: 'Record not found' }, { status: 404 });
  }

  const success = saveDb(db);

  if (success) {
    return NextResponse.json({ success: true, message: 'Record deleted' });
  } else {
    return NextResponse.json({ error: 'Failed to save changes' }, { status: 500 });
  }
}