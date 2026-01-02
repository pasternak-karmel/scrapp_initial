import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const progressFile = path.resolve(process.cwd(), 'scripts', 'scrapio-progress.json');
  try {
    if (!fs.existsSync(progressFile)) {
      return NextResponse.json({ progress: 0, text: 'En attente...' });
    }
    const raw = fs.readFileSync(progressFile, 'utf-8');
    const data = JSON.parse(raw);
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ progress: 0, text: 'Erreur de lecture progression.' });
  }
}
