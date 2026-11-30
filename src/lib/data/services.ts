export type Service = {
	number: string;
	title: string;
	description: string;
	items: string[];
};

export const services: Service[] = [
	{
		number: '01',
		title: 'Product design',
		description: 'Merancang produk digital dari riset sampai desain akhir yang siap dibangun.',
		items: ['User research', 'Wireframe', 'UI design', 'Prototype']
	},
	{
		number: '02',
		title: 'Website design',
		description: 'Website yang rapi, cepat, dan enak dipakai di semua ukuran layar.',
		items: ['Landing page', 'Company profile', 'Portfolio', 'Responsive']
	},
	{
		number: '03',
		title: 'Branding',
		description: 'Identitas visual yang konsisten supaya bisnis mudah dikenali.',
		items: ['Logo', 'Color system', 'Typography', 'Brand guideline']
	},
	{
		number: '04',
		title: 'Design system',
		description: 'Kumpulan komponen yang dipakai ulang agar tim bekerja lebih cepat.',
		items: ['Atomic design', 'Component library', 'Documentation']
	}
];