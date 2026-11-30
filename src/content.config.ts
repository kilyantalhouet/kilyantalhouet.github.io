/**
 * Content collections — the structured data behind every section of the site.
 *
 *  - Projects are Markdown files (one per project) in src/content/projects/.
 *  - Everything else is a YAML list in src/content/data/<collection>.yaml.
 *
 * Every entry may set `placeholder: true`, which renders a visible
 * "Placeholder" badge so unfinished content is never mistaken for real data.
 * Remove the flag once you replace the entry with your own information.
 *
 * Dates are strings: "YYYY", "YYYY-MM" or "YYYY-MM-DD". End dates may be "present".
 */
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryIds } from './config/categories';

const date = z
	.string()
	.regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'Use "YYYY", "YYYY-MM" or "YYYY-MM-DD"');
const endDate = z.union([date, z.literal('present')]);
const placeholder = z.boolean().default(false);

const link = z.object({
	label: z.string(),
	href: z.string(),
});

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

const projects = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			category: z.enum(categoryIds),
			/** Optional extra categories, so a project can appear under several filters. */
			secondaryCategories: z.array(z.enum(categoryIds)).default([]),
			date: date,
			endDate: endDate.optional(),
			status: z.enum(['completed', 'ongoing', 'concept']).default('completed'),
			role: z.string().optional(),
			context: z.string().optional(),
			tags: z.array(z.string()).default([]),
			tools: z.array(z.string()).default([]),
			/** Optimised cover image. Path relative to the Markdown file. */
			cover: image().optional(),
			coverAlt: z.string().optional(),
			/** CSS object-position for the cover crop, e.g. "center 20%" to keep faces in frame. */
			coverPosition: z.string().default("center"),
			/** Rich media gallery shown on the project page. */
			media: z
				.array(
					z.discriminatedUnion('type', [
						z.object({
							type: z.literal('image'),
							src: image(),
							alt: z.string(),
							caption: z.string().optional(),
						}),
						z.object({
							type: z.literal('video'),
							/** Path inside /public, e.g. "/media/my-project/demo.mp4". */
							src: z.string(),
							poster: z.string().optional(),
							caption: z.string().optional(),
							title: z.string().default('Project video'),
						}),
						z.object({
							type: z.literal('youtube'),
							id: z.string(),
							caption: z.string().optional(),
							title: z.string().default('Project video'),
						}),
						z.object({
							type: z.literal('model'),
							/** .glb / .gltf inside /public, e.g. "/models/my-part.glb". */
							src: z.string(),
							alt: z.string(),
							poster: z.string().optional(),
							caption: z.string().optional(),
						}),
					]),
				)
				.default([]),
			links: z.array(link).default([]),
			featured: z.boolean().default(false),
			/** Lower numbers appear first. Falls back to date ordering. */
			order: z.number().optional(),
			draft: z.boolean().default(false),
			placeholder,
		}),
});

/* ------------------------------------------------------------------ */
/* Timelines                                                           */
/* ------------------------------------------------------------------ */

const education = defineCollection({
	loader: file('src/content/data/education.yaml'),
	schema: z.object({
		degree: z.string(),
		field: z.string(),
		institution: z.string(),
		location: z.string().optional(),
		start: date,
		end: endDate,
		grade: z.string().optional(),
		thesis: z.string().optional(),
		summary: z.string().optional(),
		highlights: z.array(z.string()).default([]),
		url: z.string().optional(),
		placeholder,
	}),
});

const experience = defineCollection({
	loader: file('src/content/data/experience.yaml'),
	schema: z.object({
		type: z.enum(['work', 'internship']),
		role: z.string(),
		organization: z.string(),
		location: z.string().optional(),
		employment: z.string().optional(),
		start: date,
		end: endDate,
		summary: z.string().optional(),
		highlights: z.array(z.string()).default([]),
		skills: z.array(z.string()).default([]),
		url: z.string().optional(),
		placeholder,
	}),
});

/* ------------------------------------------------------------------ */
/* Research                                                            */
/* ------------------------------------------------------------------ */

const publications = defineCollection({
	loader: file('src/content/data/publications.yaml'),
	schema: z.object({
		title: z.string(),
		authors: z.array(z.string()),
		/** Exactly how your name appears in `authors`, so it can be highlighted. */
		self: z.string().optional(),
		venue: z.string(),
		type: z.enum(['journal', 'conference', 'preprint', 'book-chapter', 'thesis', 'other']),
		year: z.number().int(),
		status: z.enum(['published', 'accepted', 'under-review', 'in-preparation']).default('published'),
		doi: z.string().optional(),
		url: z.string().optional(),
		pdf: z.string().optional(),
		abstract: z.string().optional(),
		bibtex: z.string().optional(),
		placeholder,
	}),
});

const supervision = defineCollection({
	loader: file('src/content/data/supervision.yaml'),
	schema: z.object({
		level: z.enum(['bachelor', 'master', 'phd', 'other']),
		title: z.string(),
		/** Only list a student's name with their consent. */
		student: z.string().optional(),
		institution: z.string(),
		role: z.enum(['supervisor', 'co-supervisor', 'advisor']).optional(),
		/** Optional one-line description of the topic. */
		summary: z.string().optional(),
		/** Optional manual order within the same year (lower = first). */
		order: z.number().optional(),
		year: z.number().int(),
		status: z.enum(['completed', 'ongoing']).default('completed'),
		url: z.string().optional(),
		placeholder,
	}),
});

const talks = defineCollection({
	loader: file('src/content/data/talks.yaml'),
	schema: z.object({
		title: z.string(),
		event: z.string(),
		type: z.enum(['talk', 'invited-talk', 'keynote', 'poster', 'workshop', 'panel', 'demo']),
		location: z.string().optional(),
		date: date,
		url: z.string().optional(),
		slides: z.string().optional(),
		video: z.string().optional(),
		placeholder,
	}),
});

const awards = defineCollection({
	loader: file('src/content/data/awards.yaml'),
	schema: z.object({
		title: z.string(),
		issuer: z.string().optional(),
		type: z.enum(['honor', 'prize', 'award', 'scholarship', 'grant', 'fellowship']),
		date: date.optional(),
		description: z.string().optional(),
		url: z.string().optional(),
		placeholder,
	}),
});

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

const skills = defineCollection({
	loader: file('src/content/data/skills.yaml'),
	schema: z.object({
		group: z.string(),
		description: z.string().optional(),
		items: z.array(z.string()),
		order: z.number().default(0),
		placeholder,
	}),
});

const interests = defineCollection({
	loader: file('src/content/data/interests.yaml'),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		keywords: z.array(z.string()).default([]),
		order: z.number().default(0),
		placeholder,
	}),
});

export const collections = {
	projects,
	education,
	experience,
	publications,
	supervision,
	talks,
	awards,
	skills,
	interests,
};
