/**
 * Dependency-free sitemap, generated at build time from the routes and
 * project collection. Draft projects are excluded.
 */
import type { APIRoute } from 'astro';
import { getProjects } from '../lib/content';
import { withBase } from '../lib/paths';
import { cv } from '../config/site';

const staticRoutes = ['/', '/about', '/experience', '/projects', '/research', '/awards', ...(cv.available ? ['/cv'] : []), '/contact'];

export const GET: APIRoute = async ({ site }) => {
	const projects = (await getProjects()).filter((p) => !p.data.draft);
	const urls = [...staticRoutes, ...projects.map((p) => `/projects/${p.id}`)].map(
		(path) => new URL(withBase(path), site).href,
	);
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
