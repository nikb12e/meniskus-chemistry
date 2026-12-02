// Builds src/* into:
//   index.html       standalone page, open it directly in a browser
//   site/index.html  the same page with meta tags, for static hosting
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SITE = process.env.SITE_URL || 'https://meniskus-chemistry.pages.dev/';
const read = f => readFileSync(new URL('./src/' + f, import.meta.url), 'utf8');
const out = (f, s) => writeFileSync(new URL('./' + f, import.meta.url), s);

const body = [
  '<style>\n' + read('styles.css') + '</style>\n',
  read('shell.html'),
  '\n<script>\n' + read('content.js') + '\n' + read('app.js') + '</script>\n',
].join('');

const reset = ':root{color-scheme:light;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}' +
  'body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}';
const fonts = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Martian+Mono:wght@400..600&display=swap">\n';
const doc = head => '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' + head + fonts +
  '<style>' + reset + '</style>\n</head>\n<body>\n' + body + '</body>\n</html>\n';

const TITLE = 'Meniskus Chemistry';
const DESC = 'Introductory chemistry in seven chapters, with quizzes, flashcards and an interactive lab. Progress is saved in your browser.';
const siteHead = [
  `<title>${TITLE}</title>`,
  `<meta name="description" content="${DESC}">`,
  '<meta name="theme-color" content="#ECF0F5" media="(prefers-color-scheme: light)">',
  '<meta name="theme-color" content="#0A1017" media="(prefers-color-scheme: dark)">',
  `<link rel="canonical" href="${SITE}">`,
  '<link rel="icon" href="/icon.svg" type="image/svg+xml">',
  '<link rel="icon" href="/icon-192.png" sizes="192x192" type="image/png">',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
  '<meta property="og:type" content="website">',
  `<meta property="og:title" content="${TITLE}">`,
  `<meta property="og:description" content="${DESC}">`,
  `<meta property="og:url" content="${SITE}">`,
  `<meta property="og:image" content="${SITE}og.png">`,
  '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
  '<meta property="og:locale" content="en_GB">',
  '<meta name="twitter:card" content="summary_large_image">',
  '',
].join('\n');

mkdirSync(new URL('./site/', import.meta.url), { recursive: true });
out('index.html', doc(`<title>${TITLE}</title>\n`));
out('site/index.html', doc(siteHead));
out('site/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
out('site/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}</loc></url></urlset>\n`);
console.log('ok', (body.length / 1024).toFixed(1) + ' KB');
