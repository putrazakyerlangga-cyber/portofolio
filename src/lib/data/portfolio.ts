export const categories = ['All', 'Web', 'Mobile', 'Branding'] as const;
export type Category = (typeof categories)[number];

export type Project = {
	slug: string;
	title: string;
	category: Exclude<Category, 'All'>;
	year: number;
	image: string;
	href?: string;
};

export const projects: Project[] = [
	{ slug: 'kitchenette', title: 'Kitchenette', category: 'Web', year: 2026, image: '/img/kitchenette.jpg' },
	{ slug: 'nova-pay', title: 'Nova Pay', category: 'Mobile', year: 2025, image: '/img/nova-pay.jpg' },
	{ slug: 'warung-kopi', title: 'Warung Kopi', category: 'Branding', year: 2025, image: '/img/warung-kopi.jpg' },
	{ slug: 'studio-lumen', title: 'Studio Lumen', category: 'Web', year: 2024, image: '/img/studio-lumen.jpg' }
];