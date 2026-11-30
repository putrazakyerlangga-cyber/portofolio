export type Post = {
	slug: string;
	title: string;
	excerpt: string;
	category: string;
	date: string; // format YYYY-MM-DD
	readTime: number; // menit
	image: string;
};

export const posts: Post[] = [
	{
		slug: 'belajar-atomic-design',
		title: 'Belajar atomic design dari nol',
		excerpt: 'Memecah antarmuka menjadi atom, molekul, dan organisme supaya mudah dirawat.',
		category: 'Design system',
		date: '2026-11-20',
		readTime: 5,
		image: '/blog/atomic-design.jpg'
	},
	{
		slug: 'tips-portfolio-desainer',
		title: 'Tips membuat portfolio yang dilirik klien',
		excerpt: 'Tampilkan proses dan hasil, bukan hanya gambar yang cantik.',
		category: 'Career',
		date: '2026-11-10',
		readTime: 4,
		image: '/blog/portfolio-tips.jpg'
	},
	{
		slug: 'sveltekit-untuk-desainer',
		title: 'SvelteKit untuk desainer yang mau coding',
		excerpt: 'Kenapa SvelteKit terasa ramah untuk pemula yang suka tampilan.',
		category: 'Development',
		date: '2026-10-28',
		readTime: 6,
		image: '/blog/sveltekit.jpg'
	}
];