// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
//
// Deployment target: GitHub Pages user site (https://kilyantalhouet.github.io).
// Because the repository is named `<user>.github.io`, the site is served from
// the domain root, so no `base` path is required. If you ever move the site to a
// project repository (e.g. `/portfolio`), set `base: '/portfolio'` and use the
// `withBase()` helper from `src/lib/paths.ts` for every internal link (already
// done throughout the codebase).
export default defineConfig({
	site: 'https://kilyantalhouet.github.io',
	base: '/',
	output: 'static',
	trailingSlash: 'ignore',
	build: {
		format: 'directory',
	},
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'hover',
	},
	vite: {
		build: {
			// The only large chunk is <model-viewer> (~1 MB), which is lazy-loaded on
			// demand when a 3D model scrolls into view, so the warning is expected.
			chunkSizeWarningLimit: 1100,
		},
	},
	image: {
		// Allow remote images only from hosts you trust. Add entries as needed.
		domains: [],
	},
});
