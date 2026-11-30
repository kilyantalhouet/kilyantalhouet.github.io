/**
 * Global site configuration.
 *
 * This is the single place for identity, navigation and profile links.
 * Everything marked [PLACEHOLDER] must be replaced with your real details.
 */

export const site = {
	name: 'Kilyan Emre Talhouet',
	/** Initials used in the header mark. */
	shortName: 'KT',
	title: 'Mechanical Engineer · MSc',
	/** Short tagline shown in the homepage hero. */
	tagline:
		'Mechanical engineer and researcher with a master’s degree in automotive engineering, experienced in additive manufacturing, software development and robotics.',
	/** Default meta description used for SEO and social previews. */
	description:
		'Portfolio of Kilyan Emre Talhouet, mechanical and automotive engineer focused on robotics, intelligent manufacturing and industrial digitalization: ROS, teleoperation, computer vision and XR.',
	location: 'Aachen, Germany',
	/**
	 * Public contact email. Leave empty to hide the email button.
	 * NOTE: it will be visible to anyone (and to spam bots) once the site is published.
	 */
	email: 'tkilyan@gmail.com',
	/** Language code for the <html lang> attribute. */
	lang: 'en',
	/** Locale used for date formatting. */
	locale: 'en-GB',
	/** Default social preview image, relative to /public. */
	ogImage: '/og-portfolio.png',
	/** Whether the "Open to opportunities" status pill is shown in the hero. */
	availability: {
		show: false,
		label: '',
	},
} as const;

/**
 * Downloadable CV.
 * Put the PDF in /public/cv/ and set `available: true`.
 */
export const cv = {
	available: false,
	file: '/cv/CV.pdf',
	/** [PLACEHOLDER] Shown next to the download button. */
	lastUpdated: '',
} as const;

export type NavItem = { label: string; href: string };

const allNavigation: NavItem[] = [
	{ label: 'About', href: '/about' },
	{ label: 'Experience', href: '/experience' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Research', href: '/research' },
	{ label: 'Awards', href: '/awards' },
	{ label: 'CV', href: '/cv' },
	{ label: 'Contact', href: '/contact' },
];

/** The CV page and its links only appear once `cv.available` is true. */
export const navigation = allNavigation.filter((item) => item.href !== '/cv' || cv.available);

export type ProfileIcon =
	| 'github'
	| 'linkedin'
	| 'scholar'
	| 'orcid'
	| 'researchgate'
	| 'email'
	| 'web';

export type Profile = {
	label: string;
	/** Leave empty to hide the profile everywhere. */
	href: string;
	icon: ProfileIcon;
	/** Short handle or descriptor shown on the contact page. */
	handle: string;
};

/**
 * Professional profiles. Any entry with an empty `href` is hidden automatically.
 */
export const profiles: Profile[] = [
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/kilyan-emre-talhouet',
		icon: 'linkedin',
		handle: 'kilyan-emre-talhouet',
	},
	// To add more later (icons available: github, scholar, orcid, researchgate, web):
	// { label: 'GitHub', href: 'https://github.com/...', icon: 'github', handle: 'username' },
];

export const activeProfiles = profiles.filter((p) => p.href.trim() !== '');
