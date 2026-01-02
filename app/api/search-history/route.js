import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get('userId');
  if (!userId) {
    return NextResponse.json({ error: 'Utilisateur requis.' }, { status: 400 });
  }
  try {
    const history = await prisma.searchHistory.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
      select: {
        id: true,
        keyword: true,
        resultCount: true,
        createdAt: true,
        results: true,
      }
    });
    return NextResponse.json({ history });
  } catch (e) {
    return NextResponse.json({ error: 'Erreur lecture historique.' }, { status: 500 });
  }
}
