export const siteBase = '';

export const reportUrl = `${siteBase}/nips-report/`;

export const strategicPlanUrl = `${siteBase}/strategic-plan/`;

export const contactEmail = 'sabine.mayer@neuromorphic-sweden.se';

export const navigation = [
	{ href: `${siteBase}/`, label: 'Home' },
	{ href: `${siteBase}/technology/`, label: 'Technology' },
	{ href: `${siteBase}/focus-areas/`, label: 'Focus areas' },
	{ href: `${siteBase}/ecosystem/`, label: 'Ecosystem' },
	{ href: `${siteBase}/activities/`, label: 'Activities' },
	{ href: `${siteBase}/resources/`, label: 'Resources' },
	{ href: `${siteBase}/about/`, label: 'About' },
];

export const focusAreas = [
	{
		title: 'Telecom and distributed infrastructure',
		description:
			'Adaptive, energy-efficient user equipment, radio access networks, signal processing and integrated sensing and communication.',
	},
	{
		title: 'Robotics and vehicles',
		description:
			'Low-power local perception, sensor fusion and responsive autonomy without continuous dependence on cloud infrastructure.',
	},
	{
		title: 'Extreme and inaccessible environments',
		description:
			'Persistent sensing and autonomous operation in space, subsea, industrial, environmental and critical-infrastructure settings.',
	},
	{
		title: 'Healthcare and biointegrated systems',
		description:
			'Wearable and implantable sensing, continuous monitoring, prosthetics and interfaces built from biocompatible materials.',
	},
	{
		title: 'The perceptual layer of AI',
		description:
			'Multimodal sensors and near-sensor intelligence that interpret real-world events before higher-level reasoning.',
	},
];
