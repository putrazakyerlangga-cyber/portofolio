export type Project = {
    id: number; 
	company: string;
	role: string;
	period: string;
	summary: string;
	responsibilities: string[];
	highlights: { title: string; desc: string; image?: string }[];
};

export const projects: Project[] = [
	{
        id:1,
		company: 'Dewa bist',
		role: 'Lead Product Designer',
		period: '2026 — sekarang',
		summary:
			'Membantu penyiapan frontend.',
		responsibilities: [
			'Mengubah desain menjadi website',
			'Membuat UI (User Interface)',
			'Membuat website responsive',
			'Membuat interaksi website'
		],
		highlights: [
			{ title: 'Proyek 1', desc: 'Isi nanti.', image: '/futsal.jpg' },
			{ title: 'Proyek 2', desc: 'Isi nanti.', image: '/kedai.jpg' },
			{ title: 'Proyek 3', desc: 'Isi nanti.', image: '/figma.jpg' }
		]
	},
]