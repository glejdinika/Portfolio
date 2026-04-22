export const prerender = true;

/** @type {import('./$types').RequestHandler} */
export function GET({ url }) {
	const pages = [''];
	const origin = url.origin;
	const now = new Date().toISOString();

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
	.map(
		(page) => `<url>
	<loc>${origin}/${page}</loc>
	<lastmod>${now}</lastmod>
	<changefreq>weekly</changefreq>
	<priority>1.0</priority>
</url>`
	)
	.join('\n')}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'max-age=0, s-maxage=3600'
		}
	});
}
