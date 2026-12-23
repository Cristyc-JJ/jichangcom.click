import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

function walkHtml(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walkHtml(full));
    else if (entry.name.endsWith('.html')) results.push(full);
  }
  return results;
}

const htmlFiles = walkHtml(distDir);
const titles = new Map();
const descs = new Map();
const h1Issues = [];
const canonicalMissing = [];
const brokenLinks = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf-8');
  const rel = '/' + path.relative(distDir, file).replace(/\\/g, '/');

  const tMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = tMatch ? tMatch[1].trim() : '';
  titles.set(title, (titles.get(title) || 0) + 1);

  const dMatch = html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"/i);
  const desc = dMatch ? dMatch[1].trim() : '';
  descs.set(desc, (descs.get(desc) || 0) + 1);

  const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
  if (h1Matches.length !== 1) h1Issues.push(`${rel} (h1=${h1Matches.length})`);

  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch && !rel.includes('404')) canonicalMissing.push(rel);

  const htmlNoScript = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const hrefRegex = /href="(\/[^"#?]*)(?:[#?][^"]*)?"/g;
  let m;
  while ((m = hrefRegex.exec(htmlNoScript)) !== null) {
    const href = m[1];
    let target;
    if (
      href.startsWith('/_astro/') ||
      href.startsWith('/brand/') ||
      (href.startsWith('/brands/') && href.endsWith('.svg')) ||
      ['/favicon.svg', '/rss.xml', '/sitemap-index.xml'].includes(href)
    ) {
      target = path.join(distDir, href.replace(/^\//, ''));
    } else if (href.endsWith('/')) {
      target = path.join(distDir, href.replace(/^\//, ''), 'index.html');
    } else {
      target = path.join(distDir, href.replace(/^\//, ''));
    }
    if (!fs.existsSync(target)) {
      brokenLinks.push(`${rel} -> ${href}`);
    }
  }
}

const dupTitles = [...titles.entries()].filter(([, c]) => c > 1);
const dupDescs = [...descs.entries()].filter(([, c]) => c > 1);

// Verify all 12 exact registration URLs in dist/ranking/index.html
const rankingHtml = fs.readFileSync(path.join(distDir, 'ranking', 'index.html'), 'utf-8');
const expectedUrls = [
  'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
  'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
  'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
  'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
  'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
  'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
  'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
  'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
  'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
  'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
  'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
];
const missingCtas = expectedUrls.filter((u) => !rankingHtml.includes(u));

console.log('=== jichangcom.click V2.0 Production Audit ===');
console.log(`HTML pages audited: ${htmlFiles.length}`);
console.log(`Duplicate titles: ${dupTitles.length}`);
console.log(`Duplicate descriptions: ${dupDescs.length}`);
console.log(`H1 issues: ${h1Issues.length}`);
console.log(`Missing canonicals: ${canonicalMissing.length}`);
console.log(`Broken internal links: ${brokenLinks.length}`);
console.log(`Missing brand CTAs: ${missingCtas.length}`);

if (
  dupTitles.length > 0 ||
  dupDescs.length > 0 ||
  h1Issues.length > 0 ||
  canonicalMissing.length > 0 ||
  brokenLinks.length > 0 ||
  missingCtas.length > 0
) {
  console.error('AUDIT FAILED:', { dupTitles, dupDescs, h1Issues, canonicalMissing, brokenLinks, missingCtas });
  process.exit(1);
}

console.log('ALL AUDIT CHECKS PASSED!');
