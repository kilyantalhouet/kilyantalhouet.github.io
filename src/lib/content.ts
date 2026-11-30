/**
 * Typed, pre-sorted accessors for every content collection.
 * Pages should use these instead of calling getCollection() directly, so
 * ordering and draft handling stay consistent across the site.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { byDateDesc, parseDate } from './dates';

export type Project = CollectionEntry<'projects'>;

export async function getProjects(): Promise<Project[]> {
	const all = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
	return all.sort((a, b) => {
		const ao = a.data.order ?? Number.POSITIVE_INFINITY;
		const bo = b.data.order ?? Number.POSITIVE_INFINITY;
		if (ao !== bo) return ao - bo;
		return parseDate(b.data.date).getTime() - parseDate(a.data.date).getTime();
	});
}

export async function getFeaturedProjects(limit = 3) {
	return (await getProjects()).filter((p) => p.data.featured).slice(0, limit);
}

/** Sort by end date first (ongoing on top), then by start date. */
const byEndThenStart = <T extends { data: { start: string; end: string } }>(a: T, b: T) =>
	parseDate(b.data.end).getTime() - parseDate(a.data.end).getTime() ||
	parseDate(b.data.start).getTime() - parseDate(a.data.start).getTime();

export async function getEducation() {
	return (await getCollection('education')).sort(byEndThenStart);
}

export async function getExperience(type?: 'work' | 'internship') {
	const all = await getCollection('experience', (e) => !type || e.data.type === type);
	return all.sort(byEndThenStart);
}

export async function getPublications() {
	return (await getCollection('publications')).sort(
		(a, b) => b.data.year - a.data.year || a.data.title.localeCompare(b.data.title),
	);
}

export async function getSupervision() {
	return (await getCollection('supervision')).sort(
		(a, b) =>
			b.data.year - a.data.year ||
			(a.data.order ?? Number.POSITIVE_INFINITY) - (b.data.order ?? Number.POSITIVE_INFINITY),
	);
}

export async function getTalks() {
	return (await getCollection('talks')).sort(byDateDesc((t) => t.data.date));
}

export async function getAwards() {
	// Dated awards first (newest first); undated ones keep their file order.
	const all = await getCollection('awards');
	const dated = all.filter((a) => a.data.date).sort(byDateDesc((a) => a.data.date!));
	return [...dated, ...all.filter((a) => !a.data.date)];
}

export async function getSkills() {
	return (await getCollection('skills')).sort((a, b) => a.data.order - b.data.order);
}

export async function getInterests() {
	return (await getCollection('interests')).sort((a, b) => a.data.order - b.data.order);
}

/** Groups items by a key while preserving their existing order. */
export function groupBy<T, K extends string>(items: T[], key: (item: T) => K): Map<K, T[]> {
	const map = new Map<K, T[]>();
	for (const item of items) {
		const k = key(item);
		map.set(k, [...(map.get(k) ?? []), item]);
	}
	return map;
}
