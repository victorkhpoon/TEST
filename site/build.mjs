// Turns every file in products/ into a web page, plus a searchable home page.
import { cpSync, mkdirSync, readFileSync, readdirSync, existsSync, rmSync, writeFileSync } from 'node:fs';
import { marked } from 'marked';

const SITE_NAME = 'Physical Building Component Database';
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const plain = s => s.replace(/[*\\]/g, '').replace(/\s+/g, ' ').trim();

const layout = (title, body) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header><a href="/">${SITE_NAME}</a></header>
<main>
${body}
</main>
</body>
</html>
`;

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/products', { recursive: true });
cpSync('site/style.css', 'dist/style.css');

const products = readdirSync('products').filter(f => f.endsWith('.md')).map(file => {
  const slug = file.slice(0, -3);
  const md = readFileSync(`products/${file}`, 'utf8');
  const heading = md.match(/^# (.+)$/m);
  if (!heading) throw new Error(`products/${file} has no product name heading`);
  const notes = `research/${file}`;
  const draft = !existsSync(notes) || /\*\*Status:\*\* Draft/.test(readFileSync(notes, 'utf8'));
  const text = plain(md.replace(heading[0], ''));
  const summary = plain(md.replace(heading[0], '').trim().split('\n')[0]);
  return { slug, md, draft, text, summary, name: plain(heading[1]) };
}).sort((a, b) => a.name.localeCompare(b.name));

for (const p of products) {
  const note = p.draft ? '<p class="draft">Draft: this page has not been fully checked yet.</p>\n' : '';
  writeFileSync(`dist/products/${p.slug}.html`, layout(`${p.name} | ${SITE_NAME}`,
    `<p><a href="/">All products</a></p>\n<article>\n${note}${marked.parse(p.md)}</article>`));
}

writeFileSync('dist/index.html', layout(SITE_NAME, `<input id="search" type="search" autocomplete="off" aria-label="Search" aria-describedby="search-hint">
<p id="search-hint">Find a building product. Search by name or description.</p>
<ul id="results">
${products.map(p => `<li data-text="${esc(`${p.name} ${p.text}`.toLowerCase())}"><a href="/products/${p.slug}.html">${esc(p.name)}</a><p>${esc(p.summary)}</p></li>`).join('\n')}
</ul>
<p id="empty" role="status"></p>
<script>
const search = document.getElementById('search');
const items = [...document.querySelectorAll('#results li')];
function filter() {
  const words = search.value.toLowerCase().split(/\\s+/).filter(Boolean);
  for (const li of items) li.hidden = !words.every(w => li.dataset.text.includes(w));
  document.getElementById('empty').textContent = items.every(li => li.hidden) ? 'No products match your search.' : '';
}
search.addEventListener('input', filter);
filter();
</script>`));
console.log(`Built ${products.length} product page(s)`);
