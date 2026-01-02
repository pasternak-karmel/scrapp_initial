const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const EXTENSION_PATH = path.resolve(__dirname, 'scrapio-extension');

async function scrapGoogleMaps(keyword) {
  console.log('[Scrapio] Lancement Puppeteer...');
  const progressFile = path.resolve(__dirname, 'scrapio-progress.json');
  function writeProgress(progress, text) {
    try {
      fs.writeFileSync(progressFile, JSON.stringify({ progress, text }), 'utf-8');
    } catch {}
  }
  writeProgress(0, 'Lancement de la recherche...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: [
      `--disable-extensions-except=${EXTENSION_PATH}`,
      `--load-extension=${EXTENSION_PATH}`,
      '--window-size=1200,900',
    ],
    defaultViewport: null,
  });

  const page = await browser.newPage();
  writeProgress(5, 'Recherche en cours...');
  console.log('[Scrapio] Ouverture Google Maps...');
  await page.goto('https://www.google.com/maps/', { waitUntil: 'networkidle2' });


  await page.waitForSelector('input#searchboxinput');
  writeProgress(10, 'Découverte des résultats...');
  await page.type('input#searchboxinput', keyword);
  await page.keyboard.press('Enter');
  writeProgress(15, 'Extraction des données...');
  console.log(`[Scrapio] Recherche lancée pour : ${keyword}`);


  await page.waitForSelector('.scrapio-card-social', { timeout: 40000 });
  writeProgress(20, 'Veuillez patienter...');
  console.log('[Scrapio] Réseaux sociaux Scrap.io détectés, extraction en cours...');

  

  let lastCount = 0;
  let tries = 0;
  while (lastCount < 200 && tries < 15) {
    await page.evaluate(() => {
      const resultsPane = document.querySelector('div[role="feed"]');
      if (resultsPane) resultsPane.scrollBy(0, 1000);
    });
    await new Promise(r => setTimeout(r, 1500));
    const currentCount = await page.$$eval('.scrapio-card-social', cards => cards.length);
    if (currentCount > lastCount) {
      lastCount = currentCount;
      tries = 0;
      const percent = Math.min(80, 20 + Math.round((lastCount / 200) * 60));
      writeProgress(percent, `${lastCount} établissements détectés...`);
      console.log(`[Scrapio] Progression: ${lastCount} établissements détectés...`);
    } else {
      tries++;
    }
  }
  writeProgress(85, `Scroll terminé, ${lastCount} établissements détectés.`);
  console.log(`[Scrapio] Scroll terminé, ${lastCount} établissements détectés (max 200).`);

  writeProgress(90, 'Extraction des données...');
  const results = await page.$$eval('.scrapio-card-social', (cards) => {
    return cards.slice(0, 200).map(card => {
      const parent = card.closest('[aria-label]');
      const name = parent ? parent.getAttribute('aria-label') : '';
      const socials = Array.from(card.querySelectorAll('.scrapio-card-social__item')).map(item => ({
        type: item.getAttribute('data-type'),
        url: item.getAttribute('data-url'),
        title: item.getAttribute('title'),
      }));
      return { name, socials };
    });
  });
  writeProgress(98, `${results.length} établissements extraits.`);
  console.log(`[Scrapio] ${results.length} établissements extraits.`);
  results.forEach((r, i) => {
    console.log(`- [${i + 1}] ${r.name} : ${r.socials.length} réseaux sociaux`);
    r.socials.forEach(s => console.log(`   > ${s.type}: ${s.url}`));
  });

  await browser.close();
  writeProgress(100, 'Recherche terminée.');
  setTimeout(() => { try { fs.unlinkSync(progressFile); } catch {} }, 5000); 
  console.log('[Scrapio] Scraping terminé.');
  return results;
}


if (require.main === module) {
  const keyword = process.argv[2] || 'dentiste Paris';
  scrapGoogleMaps(keyword).then(res => {
    if (!res || !Array.isArray(res)) {
      console.log('[Scrapio] Résultat JSON: []');
    } else {
      console.log('[Scrapio] Résultat JSON:', JSON.stringify(res, null, 2));
    }
  }).catch(e => {
    console.error('[Scrapio] Erreur:', e);
    console.log('[Scrapio] Résultat JSON: []');
  });
}

module.exports = scrapGoogleMaps;
