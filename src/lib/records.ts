/** Maps collection entries to the generic RecordList item shape. */
import type { CollectionEntry } from 'astro:content';
import { formatDate } from './dates';
import { labels } from './labels';

export interface RecordItem {
	id: string;
	when: string;
	title: string;
	subtitle?: string;
	description?: string;
	label?: string;
	tags?: string[];
	href?: string;
	links?: { label: string; href: string }[];
	placeholder?: boolean;
}

export function awardToRecord({ id, data }: CollectionEntry<'awards'>): RecordItem {
	return {
		id,
		when: data.date ? formatDate(data.date) : '',
		title: data.title,
		subtitle: data.issuer,
		description: data.description,
		label: labels.awardType[data.type],
		href: data.url,
		placeholder: data.placeholder,
	};
}

export function talkToRecord({ id, data }: CollectionEntry<'talks'>): RecordItem {
	const links = [
		data.slides && { label: 'Slides', href: data.slides },
		data.video && { label: 'Video', href: data.video },
	].filter(Boolean) as { label: string; href: string }[];
	return {
		id,
		when: formatDate(data.date),
		title: data.title,
		subtitle: [data.event, data.location].filter(Boolean).join(' · '),
		label: labels.talkType[data.type],
		href: data.url,
		links,
		placeholder: data.placeholder,
	};
}

export function supervisionToRecord({ id, data }: CollectionEntry<'supervision'>): RecordItem {
	return {
		id,
		when: String(data.year),
		title: data.title,
		subtitle: [data.student, data.institution].filter(Boolean).join(' · '),
		description: data.summary,
		label: labels.supervisionLevel[data.level],
		tags: [
			...(data.role ? [labels.supervisionRole[data.role]] : []),
			...(data.status === 'ongoing' ? ['Ongoing'] : []),
		],
		href: data.url,
		placeholder: data.placeholder,
	};
}
