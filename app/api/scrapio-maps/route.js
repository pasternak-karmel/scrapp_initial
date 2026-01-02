import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';
import prisma from '../../../lib/prisma';

export async function POST(req) {
  const { keyword, userId } = await req.json();
  if (!keyword) {
    return NextResponse.json({ error: 'Mot clé requis.' }, { status: 400 });
  }

  const scriptPath = path.resolve(process.cwd(), 'scripts', 'scrapio_maps.js');
  console.log('[API] Lancement du scraping Scrap.io pour:', keyword);

  return new Promise((resolve) => {
    const proc = spawn('node', [scriptPath, keyword], { stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    let error = '';

    proc.stdout.on('data', (data) => {
      output += data.toString();
      process.stdout.write(data);
    });
    proc.stderr.on('data', (data) => {
      error += data.toString();
      process.stderr.write(data);
    });
    proc.on('close', async () => {
      const match = output.match(/\[Scrapio\] Résultat JSON:(.*)$/ms);
      if (match) {
        try {
          const json = JSON.parse(match[1]);
          let finalUserId = userId || 'anonymous';
          let user = null;
          try {
            user = await prisma.user.findUnique({ where: { id: finalUserId } });
            if (!user && finalUserId.includes('@')) {
              user = await prisma.user.findUnique({ where: { email: finalUserId } });
            }
            if (!user && finalUserId !== 'anonymous') {
              if (finalUserId.includes('@')) {
                user = await prisma.user.create({ data: { email: finalUserId } });
              } else {
                user = await prisma.user.create({ data: { username: finalUserId } });
              }
            } else if (!user && finalUserId === 'anonymous') {
              user = await prisma.user.findUnique({ where: { username: 'anonymous' } });
              if (!user) {
                user = await prisma.user.create({ data: { username: 'anonymous' } });
              }
            }
            finalUserId = user.id;
          } catch (e) {
            console.error('Erreur vérification/création utilisateur:', e);
          }
          try {
            await prisma.searchHistory.create({
              data: {
                userId: finalUserId,
                keyword,
                resultCount: Array.isArray(json) ? json.length : 0,
                results: json,
              },
            });
          } catch (e) {
            console.error('Erreur enregistrement historique:', e);
          }
          resolve(NextResponse.json({ results: json }));
        } catch (e) {
          resolve(NextResponse.json({ error: 'Erreur parsing JSON.' }, { status: 500 }));
        }
      } else {
        resolve(NextResponse.json({ error: error || 'Aucun résultat.' }, { status: 500 }));
      }
    });
  });
}
