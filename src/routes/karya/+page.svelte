<script lang="ts">
	import ContactBand from '$organisms/ContactBand.svelte';

	const role = {
		title: 'Senior UI/UX Designer',
		company: 'Studio Example',
		period: '2019 — 2022',
		summary:
			'Merancang antarmuka dan alur pengguna untuk produk digital, dari riset awal sampai desain yang siap dikembangkan.',
		focus: [
			{ title: 'Desain antarmuka', desc: 'Membuat tampilan yang bersih dan konsisten untuk web dan mobile.' },
			{ title: 'Riset pengguna', desc: 'Wawancara dan tes kegunaan untuk menguji ide sebelum dikembangkan.' },
			{ title: 'Wireframe dan prototipe', desc: 'Mengubah ide menjadi alur yang bisa diklik dan diuji.' },
			{ title: 'Handoff ke developer', desc: 'Menyiapkan spesifikasi dan aset supaya implementasi berjalan mulus.' }
		],
		skills: ['UI Design', 'UX Research', 'Wireframing', 'Prototyping', 'Usability Testing']
	};
</script>

<svelte:head>
	<title>{role.title} — D.Nova</title>
</svelte:head>

<div class="flex flex-col gap-24 pb-10">
	<section class="flex flex-col gap-10 px-6 pt-32 md:px-16">
		<a href="/about" class="text-sm text-neutral-500 hover:text-neutral-900">← Kembali ke About</a>

		<div class="flex flex-col gap-4">
			<span class="text-sm tracking-wide text-neutral-500 uppercase">(Peran)</span>
			<h1 class="text-6xl font-light tracking-tight md:text-8xl">{role.title}</h1>
			<p class="text-xl text-neutral-500">{role.company} · {role.period}</p>
		</div>

		<p class="max-w-3xl text-2xl leading-relaxed">{role.summary}</p>
	</section>

	<section class="grid gap-10 px-6 md:grid-cols-[1fr_2fr] md:px-16">
		<span class="text-sm text-neutral-500 uppercase">(Fokus kerja)</span>
		<ul class="flex flex-col border-t border-neutral-300">
			{#each role.focus as item, i}
				<li class="flex gap-8 border-b border-neutral-300 py-6">
					<span class="pt-1 text-sm text-neutral-500">0{i + 1}</span>
					<div>
						<h3 class="text-2xl font-medium">{item.title}</h3>
						<p class="text-lg text-neutral-500">{item.desc}</p>
					</div>
				</li>
			{/each}
		</ul>
	</section>

	<section class="grid gap-10 px-6 md:grid-cols-[1fr_2fr] md:px-16">
		<span class="text-sm text-neutral-500 uppercase">(Keahlian)</span>
		<ul class="flex flex-wrap gap-3.5">
			{#each role.skills as s}
				<li class="rounded-full border border-neutral-900 px-6 py-3 text-lg">{s}</li>
			{/each}
		</ul>
	</section>

	<section class="px-6 md:px-16">
		<a href="/about/lead-product-designer" class="text-lg underline underline-offset-4">Lihat pengalaman berikutnya: Lead Product Designer →</a>
	</section>

	<ContactBand title="Let's work together." href="/contact" />
</div>