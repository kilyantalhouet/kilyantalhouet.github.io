/**
 * Normalises education and experience entries into one timeline shape, so a
 * single <Timeline> component can render either — or both, merged.
 */
import type { CollectionEntry } from 'astro:content';
import { labels } from './labels';
import { parseDate } from './dates';

export type TimelineKind = 'education' | 'work' | 'internship';

export interface TimelineEntry {
	id: string;
	kind: TimelineKind;
	kindLabel: string;
	title: string;
	organization: string;
	location?: string;
	meta?: string;
	start: string;
	end: string;
	summary?: string;
	detail?: { label: string; value: string };
	highlights: string[];
	tags: string[];
	url?: string;
	placeholder: boolean;
}

export function educationToTimeline(e: CollectionEntry<'education'>): TimelineEntry {
	const d = e.data;
	return {
		id: `edu-${e.id}`,
		kind: 'education',
		kindLabel: 'Education',
		title: `${d.degree}, ${d.field}`,
		organization: d.institution,
		location: d.location,
		meta: d.grade,
		start: d.start,
		end: d.end,
		summary: d.summary,
		detail: d.thesis ? { label: 'Thesis', value: d.thesis } : undefined,
		highlights: d.highlights,
		tags: [],
		url: d.url,
		placeholder: d.placeholder,
	};
}

export function experienceToTimeline(e: CollectionEntry<'experience'>): TimelineEntry {
	const d = e.data;
	return {
		id: `exp-${e.id}`,
		kind: d.type,
		kindLabel: labels.experienceType[d.type],
		title: d.role,
		organization: d.organization,
		location: d.location,
		meta: d.employment,
		start: d.start,
		end: d.end,
		summary: d.summary,
		highlights: d.highlights,
		tags: d.skills,
		url: d.url,
		placeholder: d.placeholder,
	};
}

export function sortTimeline(items: TimelineEntry[]): TimelineEntry[] {
	return [...items].sort(
		(a, b) =>
			parseDate(b.end).getTime() - parseDate(a.end).getTime() ||
			parseDate(b.start).getTime() - parseDate(a.start).getTime(),
	);
}
