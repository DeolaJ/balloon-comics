/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('fs');
const fg = require('fast-glob');
const cast = require('../components/Characters/cast.json');

async function generateSiteMap() {
  const pages = await fg(['pages/**/*.tsx', '!pages/_*.tsx', '!pages/api/**']);
  const routes = pages
    .filter((page) => !page.includes('['))
    .map((page) =>
      page
        .replace(/^pages/, '')
        .replace(/\.tsx$/, '')
        .replace(/\/index$/, '')
    )
    .concat(cast.map(({ slug }) => `/characters/${slug}`));

  const currentDate = new Date().toISOString();

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes
    .map((route) => {
      return `
        <url>
          <loc>${`https://ballooncomics.com${route}`}</loc>
          <lastmod>${currentDate}</lastmod>
          <changefreq>monthly</changefreq>
          <priority>1.0</priority>
        </url>`;
    })
    .join('')}
</urlset>
  `;

  fs.writeFileSync('public/sitemap.xml', sitemap);
}

generateSiteMap();
