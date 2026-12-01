<script lang="ts">
	import { page } from '$app/state';
	import ContactBand from '$organisms/ContactBand.svelte';
	import { projects } from '$lib/data/projects';

	let id = $derived(page.url.searchParams.get('id'));
	let project = $derived(projects.find((p) => p.company === id));
</script>

<svelte:head>
	<title>{project ? project.company : 'Project'} — D.Nova</title>
</svelte:head>

{#if project}
	<div class="flex flex-col gap-24 pb-10">
		<section class="flex flex-col gap-10 px-6 pt-32 md:px-16">
			<a href="/about" class="text-sm text-neutral-500 hover:text-neutral-900">← Kembali ke About</a>

			<div class="flex flex-col gap-4">
				<span class="text-sm tracking-wide text-neutral-500 uppercase">(Experience)</span>
				<h1 class="text-6xl font-light tracking-tight md:text-8xl">{project.company}</h1>
				<p class="text-xl text-neutral-500">{project.role} · {project.period}</p>
			</div>

			<p class="max-w-3xl text-2xl leading-relaxed">{project.summary}</p>
		</section>

		<section class="grid gap-10 px-6 md:grid-cols-[1fr_2fr] md:px-16">
			<span class="text-sm text-neutral-500 uppercase">(Tanggung jawab)</span>
			<ul class="flex flex-col border-t border-neutral-300">
				{#each project.responsibilities as item, i}
					<li class="flex gap-8 border-b border-neutral-300 py-6">
						<span class="pt-1 text-sm text-neutral-500">0{i + 1}</span>
						<p class="text-xl">{item}</p>
					</li>
				{/each}
			</ul>
		</section>

		<section class="grid gap-10 px-6 md:grid-cols-[1fr_2fr] md:px-16">
			<span class="text-sm text-neutral-500 uppercase">(Highlight)</span>
			<div class="grid gap-6 md:grid-cols-3">
				{#each project.highlights as h}
					<div class="rounded-3xl bg-neutral-200/60 p-8">
						{#if h.image}
							<img
								src={h.image}
								alt={h.title}
								loading="lazy"
								class="mb-6 aspect-4/3 w-full rounded-2xl object-cover"
							/>
						{/if}
						<h3 class="mb-2 text-xl font-medium">{h.title}</h3>
						<p class="text-neutral-500">{h.desc}</p>
					</div>
				{/each}
			</div>
		</section>

		<ContactBand title="Let's work together." />
	</div>
{:else}
	<div class="flex flex-col gap-6 px-6 pt-32 md:px-16">
		<h1 class="text-4xl font-light">Project tidak ditemukan</h1>
		<a href="/about" class="underline">← Kembali ke About</a>
	</div>
{/if}