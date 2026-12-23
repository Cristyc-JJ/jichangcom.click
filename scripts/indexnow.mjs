import fs from 'node:fs';
import path from 'node:path';

const HOST = 'jichangcom.click';
const KEY = '4e8c2c2aab99473fad9be881593698e1';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const sitemapPath = path.resolve('dist', 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('dist/sitemap.xml not found. Run npm run build first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf-8');
const urlSet = new Set();
for (const match of xml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)) {
  urlSet.add(match[1].trim());
}

const urlList = [...urlSet];
if (urlList.length === 0) {
  console.error('No URLs found in dist/sitemap.xml.');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`Submitting ${urlList.length} URLs to IndexNow (${ENDPOINT})...`);
const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify(payload),
});

const text = await res.text();
console.log(`HTTP ${res.status} ${res.statusText}`);
if (text) console.log('Response:', text);

if (res.status !== 200 && res.status !== 202) {
  process.exit(1);
}

console.log('IndexNow submission succeeded.');
