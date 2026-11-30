export type Project = {
    id: number; 
	company: string;
	role: string;
	period: string;
	summary: string;
	responsibilities: string[];
	highlights: { title: string; desc: string }[];
};

export const projects: Project[] = [
	{
        id:1,
		company: 'Wolpxel Agency',
		role: 'Lead Product Designer',
		period: '2022 — sekarang',
		summary:
			'Memimpin tim desain produk untuk klien startup, dari riset hingga antarmuka final yang siap dirilis.',
		responsibilities: [
			'Memimpin proses desain dari discovery sampai handoff ke developer',
			'Membangun dan merawat design system lintas proyek',
			'Mendampingi desainer junior dan mereview hasil kerja tim',
			'Berkolaborasi langsung dengan klien dan product manager'
		],
		highlights: [
			{ title: 'Proyek 1', desc: 'Isi nanti.' },
			{ title: 'Proyek 2', desc: 'Isi nanti.' },
			{ title: 'Proyek 3', desc: 'Isi nanti.' }
		]
	},
	{
        id: 2,
		company: 'Studio Example',
		role: 'Senior UI/UX Designer',
		period: '2019 — 2022',
		summary:
			'Merancang antarmuka dan alur pengguna untuk produk digital, dari riset awal sampai desain yang siap dikembangkan.',
		responsibilities: [
			'Membuat tampilan yang bersih dan konsisten untuk web dan mobile',
			'Menjalankan wawancara dan tes kegunaan',
			'Menyusun wireframe dan prototipe yang bisa diklik',
			'Menyiapkan spesifikasi dan aset untuk developer'
		],
		highlights: [
			{ title: 'Proyek 1', desc: 'Isi nanti.' },
			{ title: 'Proyek 2', desc: 'Isi nanti.' },
			{ title: 'Proyek 3', desc: 'Isi nanti.' }
		]
	},
	{
        id: 3,
		company: 'Freelance',
		role: 'Visual Designer',
		period: '2016 — 2019',
		summary:
			'Mengerjakan proyek visual untuk berbagai klien, dari identitas merek sampai materi digital yang menarik.',
		responsibilities: [
			'Merancang logo, warna, dan tipografi untuk identitas merek',
			'Membuat materi promosi untuk media sosial, cetak, dan web',
			'Membuat ilustrasi dan aset visual khas',
			'Mengelola brief, revisi, dan tenggat secara mandiri'
		],
		highlights: [
			{ title: 'Proyek 1', desc: 'Isi nanti.' },
			{ title: 'Proyek 2', desc: 'Isi nanti.' },
			{ title: 'Proyek 3', desc: 'Isi nanti.' }
		]
	}
];