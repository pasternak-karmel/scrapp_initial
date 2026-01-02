import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function DELETE(req) {
  const { id, userId } = await req.json();
  if (!id || !userId) {
    return NextResponse.json({ error: 'id et userId requis.' }, { status: 400 });
  }
  try {
    const deleted = await prisma.searchHistory.delete({
      where: { id },
    });
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: 'Erreur suppression.' }, { status: 500 });
  }
}
