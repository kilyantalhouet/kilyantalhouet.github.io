import { site } from '../config/site';

/** Parses "YYYY", "YYYY-MM" or "YYYY-MM-DD" into a sortable Date (UTC). */
export function parseDate(value: string): Date {
	if (value === 'present') return new Date();
	const [y, m = '1', d = '1'] = value.split('-');
	return new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
}

/** Formats a date string at the precision it was written with. */
export function formatDate(value: string): string {
	if (value === 'present') return 'Present';
	const parts = value.split('-');
	const date = parseDate(value);
	if (parts.length === 1) return parts[0];
	const opts: Intl.DateTimeFormatOptions =
		parts.length === 2
			? { year: 'numeric', month: 'short', timeZone: 'UTC' }
			: { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' };
	return new Intl.DateTimeFormat(site.locale, opts).format(date);
}

export function formatRange(start: string, end?: string): string {
	if (!end || end === start) return formatDate(start);
	return `${formatDate(start)} — ${formatDate(end)}`;
}

/** Machine-readable value for <time datetime="">. */
export function isoDate(value: string): string {
	return value === 'present' ? new Date().toISOString().slice(0, 10) : value;
}

export function byDateDesc<T>(get: (item: T) => string) {
	return (a: T, b: T) => parseDate(get(b)).getTime() - parseDate(get(a)).getTime();
}
