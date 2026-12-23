const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
const explorer = read('components/SectorTaxonomyExplorer.js');
const quote = read('components/DirectorySectorQuoteForm.js');
const editorial = read('lib/directoryServiceEditorial.js');
const card = read('components/cards/DiscoveryEntityCard.js');
const chat = read('components/WeyakChat.js');
const routes = [
  read('pages/uae/[activity]/[emirate].js'),
  read('pages/en/uae/[emirate]/[area].js'),
];
assert.equal((explorer.match(/<DirectorySectorQuoteForm\b/g) || []).length, 1, 'sector explorer must render one form, not one per specialty');
assert.match(explorer, /quotePlacement!=='external'/);
assert.match(explorer, /onServiceRequest\?\.\(key\)/);
assert.match(explorer, /href="#directory-quote"/);
assert.match(explorer, /setExpandedSpecialty/);
assert.match(explorer, /<section key=\{'services-'/);
assert.match(explorer, /hidden=\{!expanded\}/);
assert.match(explorer, /grid grid-cols-2 items-start gap-3/);
assert.doesNotMatch(explorer, /expanded\?'col-span-2'/);
assert.match(explorer, /aria-expanded=\{expanded\}/);
assert.match(explorer, /aria-controls=\{'specialty-services-'/);
assert.match(explorer, /<button type="button" onClick=\{\(\)=>setExpandedSpecialty\(null\)\}/);
assert.match(explorer, /Explore services/);
assert.match(explorer, /استعرض الخدمات/);
assert.doesNotMatch(explorer, /item\.services\.length/);
assert.doesNotMatch(explorer, /View \$\{item\.services\.length\}/);
assert.doesNotMatch(explorer, /عرض الخدمات \(/);
assert.doesNotMatch(explorer, /من خدمات هذا التخصص:/);
assert.match(quote, /id="directory-quote"/);
assert.equal((quote.match(/<form\b/g) || []).length, 0, 'no duplicate quotation form');
assert.match(quote, /sourceGroups.map\(group => <optgroup/);
assert.match(quote, /'\/en\/weyaak' : '\/weyaak'/);
assert.doesNotMatch(quote, /customerPhone|buildServiceQuoteWhatsappUrl|window.open/);
assert.doesNotMatch(editorial, /return \[lead,prompt/);
assert.match(editorial, /if \(lead\) return lead/);
for (const route of routes) {
  assert.equal((route.match(/<DirectorySectorQuoteForm\b/g) || []).length, 2, 'one form in each mutually exclusive rendered page mode: sector or area');
  assert.match(route, /regionArea&&<DirectorySectorQuoteForm locale=/);
  assert.match(route, /quotePlacement="external"/);
  assert.match(route, /onServiceRequest=\{setRequestedService\}/);
  assert.match(route, /requestedService=\{requestedService\}/);
  assert.match(route, /groups=\{sectorTaxonomy\|\|\[\]\}/);
  assert.ok(route.indexOf('<DirectorySectorQuoteForm') > route.indexOf('<UaeSmartFooter'), 'customer form must follow footer-style directory content');
}
assert.match(card, /aspect-\[16\/10\]/);
assert.match(card, /object-cover object-center/);
assert.match(card, /grid-cols-2 gap-2/);
assert.doesNotMatch(card, /mt-auto flex/);
assert.match(chat, /weyaak-full-chat/);
assert.match(chat, /busy.current/);
console.log('Directory mobile cards, one service selector and unified Weyaak CTA: PASS.');
