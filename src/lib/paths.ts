const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function sitePath(path = '') {
  const relative = path.replace(/^\/+/, '');
  // Public HTML apps need an explicit file in Astro's development server.
  // Their existing directory URLs remain valid on GitHub Pages.
  const publicApp = /^(?:guestbook|tools\/(?:travel|leave|qr|bokmoo))\/$/.test(relative);
  return `${base}${relative}${publicApp ? 'index.html' : ''}`;
}
