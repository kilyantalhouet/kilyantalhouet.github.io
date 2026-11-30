/**
 * Prefix an internal path with the configured `base` (see astro.config.mjs).
 * External URLs, anchors, mailto: and tel: links are returned unchanged.
 * Use this for every internal href/src so the site keeps working if it is
 * ever deployed under a sub-path.
 */
export function withBase(path: string): string {
	if (!path || /^(?:[a-z]+:|\/\/|#)/i.test(path)) return path;
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	const clean = path.startsWith('/') ? path : `/${path}`;
	return `${base}${clean}` || '/';
}

/** True when `href` should be marked as the current navigation item. */
export function isActive(currentPath: string, href: string): boolean {
	const strip = (p: string) => p.replace(/\/+$/, '') || '/';
	const current = strip(currentPath);
	const target = strip(withBase(href));
	if (target === strip(withBase('/'))) return current === target;
	return current === target || current.startsWith(`${target}/`);
}

export function isExternal(href: string): boolean {
	return /^https?:\/\//i.test(href);
}
