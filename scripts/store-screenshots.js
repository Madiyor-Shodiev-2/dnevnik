const { chromium } = require('playwright');
const fs = require('fs');
const seeds = JSON.parse(fs.readFileSync('/tmp/seeds.json', 'utf8'));
const UI = JSON.parse(fs.readFileSync('/tmp/ui.json', 'utf8'));
const OUT = process.argv[2];
const only = process.argv[3];
(async () => {
  const browser = await chromium.launch();
  for (const lang of Object.keys(seeds)) {
    if (only && lang !== only) continue;
    const t = UI[lang];
    const dir = `${OUT}/${lang}`; fs.mkdirSync(dir, { recursive: true });
    const mk = async (withLife) => {
      const ctx = await browser.newContext({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 3, locale: lang });
      await ctx.addInitScript(([s, l, wl]) => {
        if (localStorage.getItem('__seeded')) return;
        localStorage.clear();
        localStorage.setItem('dnevnik.lang', l);
        localStorage.setItem('dnevnik.profile.v1', JSON.stringify(s.profile));
        if (wl) localStorage.setItem('dnevnik.life.v2', JSON.stringify(s.life));
        localStorage.setItem('__seeded', '1');
      }, [seeds[lang], lang, withLife]);
      const page = await ctx.newPage();
      await page.goto('http://localhost:8081/');
      await page.waitForTimeout(1500);
      return { ctx, page };
    };
    const shot = async (page, name) => { await page.waitForTimeout(900); await page.screenshot({ path: `${dir}/${name}.png` }); };
    // 1 menu, 3 diary, 4 inventory, 5 book
    let { ctx, page } = await mk(true);
    await shot(page, '1-menu');
    await page.getByText(t.continue, { exact: true }).click();
    await shot(page, '3-diary');
    await page.getByText(/🎒/).first().click();
    await shot(page, '4-inventory');
    await ctx.close();
    ({ ctx, page } = await mk(true));
    await page.getByText(new RegExp('^' + t.book)).click();
    await shot(page, '5-book');
    await ctx.close();
    // 2 new life with countries
    ({ ctx, page } = await mk(false));
    await page.getByText(t.newLife, { exact: true }).click();
    await shot(page, '2-new-life');
    await ctx.close();
    console.log('done', lang);
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
