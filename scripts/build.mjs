import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { build, createServer, loadEnv } from 'vite';

const { values: { mode } } = parseArgs({
  options: { mode: { type: 'string', default: 'production' } },
});
const { SITE_URL: configuredUrl } = loadEnv(mode, process.cwd(), 'SITE_URL');
let siteUrl;

if (configuredUrl) {
  siteUrl = new URL(configuredUrl);
  if (!['http:', 'https:'].includes(siteUrl.protocol) || siteUrl.pathname !== '/' ||
      siteUrl.username || siteUrl.password || siteUrl.search || siteUrl.hash) {
    throw new Error('SITE_URL must be the HTTP or HTTPS origin of the deployed portfolio.');
  }
}

await build({ mode });

const renderer = await createServer({
  mode,
  server: { middlewareMode: true, ws: false },
  appType: 'custom',
});

try {
  const { render } = await renderer.ssrLoadModule('/src/entry-server.jsx');
  const indexPath = 'dist/index.html';
  const template = await readFile(indexPath, 'utf8');
  const contentMarker = '<!-- portfolio-content -->';
  const seoMarker = '<!-- portfolio-seo -->';

  if (!template.includes(contentMarker) || !template.includes(seoMarker)) {
    throw new Error('Portfolio HTML template is missing a build marker.');
  }

  let html = template.replace(contentMarker, () => render());
  if (siteUrl) {
    const socialImage = new URL('/images/social-preview.jpg', siteUrl);
    const metadata = [
      `<link rel="canonical" href="${siteUrl}" />`,
      `<meta property="og:url" content="${siteUrl}" />`,
      `<meta property="og:image" content="${socialImage}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Taha Shaikh’s backend developer portfolio" />',
      `<meta name="twitter:image" content="${socialImage}" />`,
      '<meta name="twitter:image:alt" content="Taha Shaikh’s backend developer portfolio" />',
    ];
    html = html.replace(seoMarker, () => metadata.join('\n    '))
      .replace('name="twitter:card" content="summary"', 'name="twitter:card" content="summary_large_image"');

    const sitemapUrl = new URL('/sitemap.xml', siteUrl);
    const robotsPath = 'dist/robots.txt';
    const robots = await readFile(robotsPath, 'utf8');
    await Promise.all([
      writeFile(robotsPath, `${robots.trimEnd()}\n\nSitemap: ${sitemapUrl}\n`),
      writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}</loc></url>\n</urlset>\n`),
    ]);
  } else {
    html = html.replace(seoMarker, '');
  }

  await writeFile(indexPath, html);
} finally {
  await renderer.close();
}
