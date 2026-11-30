/**
 * Engineering project categories.
 *
 * The `id` values are what you write in a project's `category` frontmatter field.
 * The order here is the order used on the homepage and in the filter bar.
 * To add a category: add an entry here — the content schema, filter bar and
 * project pages pick it up automatically.
 */
export const projectCategories = [
	{
		id: 'robotics-automation',
		label: 'Robotics & Automation',
		short: 'Robotics',
		description: 'Robot systems, teleoperation, ROS integration, control and mechatronics.',
	},
	{
		id: 'ai-software',
		label: 'AI, Vision & Software',
		short: 'AI / Vision',
		description: 'Computer vision, robot learning, image processing and software engineering.',
	},
	{
		id: 'xr',
		label: 'VR, AR & XR',
		short: 'XR',
		description: 'Virtual, augmented and mixed reality for engineering and robotics.',
	},
	{
		id: 'cad-mechanical',
		label: 'CAD & Mechanical',
		short: 'CAD',
		description: 'Mechanical design, CAD modelling, structural analysis and manufacturing.',
	},
] as const;

export type ProjectCategoryId = (typeof projectCategories)[number]['id'];

export const categoryIds = projectCategories.map((c) => c.id) as [
	ProjectCategoryId,
	...ProjectCategoryId[],
];

export function getCategory(id: ProjectCategoryId) {
	return projectCategories.find((c) => c.id === id)!;
}
