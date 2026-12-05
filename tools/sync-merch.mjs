// Daily sync of Keyla Creates merch from her public Jotform into data/merch.json.
// Run by .github/workflows/sync-merch.yml. Node 20+, no dependencies.
import fs from 'node:fs';

const FORM = 'https://form.jotform.com/262045909806159';
const OUT = new URL('../data/merch.json', import.meta.url);

const html = process.argv[2] ? fs.readFileSync(process.argv[2], 'utf8')
  : await (await fetch(FORM, { headers: { 'user-agent': 'Mozilla/5.0 (Monsters app merch sync)' } })).text();

const dec = s => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const strip = s => dec(s.replace(/<[^>]+>/g, ' '));

// Category id -> name, from the category filter options.
const cats = new Map(); // keeps the form's category order
for (const m of html.matchAll(/value="(\d+)"\s*\/><span>([^<]+)<\/span>/g)) cats.set(m[1], dec(m[2]));

const parts = html.split('<span class="form-product-item ').slice(1);
const items = [];
for (const raw of parts) {
  const p = raw.split('<div class="payment_footer')[0];
  const name = (p.match(/class="form-product-name"[^>]*>([^<]+)</) || [])[1];
  if (!name) continue;
  const catId = ((p.match(/categories="([^"]*)"/) || [])[1] || '').split(',')[0];
  const img = (p.match(/<img[^>]+src="(https:\/\/www\.jotform\.com\/uploads\/[^"]+)"/) || [])[1] || '';
  const descHtml = (p.match(/class="form-product-description"[^>]*>([\s\S]*?)<\/span><\/span><\/div>/) || [])[1] || '';
  const desc = strip(descHtml).replace(/\s+-\s+/g, ' · ');
  const base = parseFloat((p.match(/_price" aria-hidden="true">([\d.]+)</) || [])[1] || '0');
  const sizes = [...p.matchAll(/\[item_1\]" value="([^"]+)"/g)].map(m => dec(m[1]));
  const childPrices = [...p.matchAll(/id="input_\d+_\d+_\d+_price" aria-hidden="true">([\d.]+)</g)].map(m => parseFloat(m[1]));
  const prices = childPrices.length ? childPrices : [base];
  items.push({ cat: cats.get(catId) || 'Other', name: dec(name), desc, price: Math.min(...prices), varies: new Set(prices).size > 1, sizes, img });
}

if (items.length < 5) {
  console.error(`Only found ${items.length} products; not updating (form layout may have changed).`);
  process.exit(1);
}
const order = [...cats.values()];
items.sort((a, b) => (order.indexOf(a.cat) + 1 || 99) - (order.indexOf(b.cat) + 1 || 99));
const next = JSON.stringify({ source: FORM, categories: order.filter(c => items.some(i => i.cat === c)), items }, null, 1) + '\n';
const prev = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
if (prev === next) { console.log(`No changes (${items.length} products).`); process.exit(0); }
fs.mkdirSync(new URL('../data/', import.meta.url), { recursive: true });
fs.writeFileSync(OUT, next);
console.log(`Updated data/merch.json with ${items.length} products.`);
