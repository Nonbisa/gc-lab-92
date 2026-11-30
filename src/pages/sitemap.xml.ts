import { guides } from '../data/guides';

const staticPaths = [
  '',
  'about/',
  'contact/',
  'changelog/',
  'guestbook/',
  'privacy/',
  'guides/',
  ...guides.map(guide => 'guides/' + guide.slug + '/'),
  'tools/',
  'tools/travel/',
  'tools/leave/',
  'tools/qr/',
  'tools/bokmoo/',
];

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function GET({ site }: { site?: URL }) {
  const origin = site ?? new URL('https://www.nonbisa.com/');
  const staticUrls = staticPaths.map((path) => {
    const location = escapeXml(new URL(path, origin).toString());
    return `  <url><loc>${location}</loc></url>`;
  });

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...staticUrls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
