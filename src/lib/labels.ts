/** Human-readable labels for enum values used in the content schemas. */
export const labels = {
	publicationType: {
		journal: 'Journal article',
		conference: 'Conference paper',
		preprint: 'Preprint',
		'book-chapter': 'Book chapter',
		thesis: 'Thesis',
		other: 'Other',
	},
	publicationStatus: {
		published: 'Published',
		accepted: 'Accepted',
		'under-review': 'Under review',
		'in-preparation': 'In preparation',
	},
	supervisionLevel: {
		bachelor: "Bachelor's thesis",
		master: "Master's thesis",
		phd: 'Doctoral thesis',
		other: 'Other',
	},
	supervisionRole: {
		supervisor: 'Supervisor',
		'co-supervisor': 'Co-supervisor',
		advisor: 'Advisor',
	},
	talkType: {
		talk: 'Talk',
		'invited-talk': 'Invited talk',
		keynote: 'Keynote',
		poster: 'Poster',
		workshop: 'Workshop',
		panel: 'Panel',
		demo: 'Demo',
	},
	awardType: {
		honor: 'Honor',
		prize: 'Prize',
		award: 'Award',
		scholarship: 'Scholarship',
		grant: 'Grant',
		fellowship: 'Fellowship',
	},
	projectStatus: {
		completed: 'Completed',
		ongoing: 'Ongoing',
		concept: 'Concept',
	},
	experienceType: {
		work: 'Professional',
		internship: 'Internship',
	},
} as const;
