<script lang="ts">
	import { projects, categories, type Category } from '$lib/data/portfolio';
	import FilterChip from '../atoms/FilterChip.svelte';
	import ProjectCard from '../molecules/ProjectCard.svelte';

	let active = $state<Category>('All');

	const filtered = $derived(
		active === 'All' ? projects : projects.filter((p) => p.category === active)
	);
</script>

<section id="portfolio" class="px-6 pb-20 pt-6 md:px-16">
	<p class="mb-3 text-xs tracking-widest text-neutral-500">(PORTFOLIO)</p>

	<h1 class="mb-8 text-5xl leading-[1.02] tracking-tighter md:text-7xl">
		Selected work <span class="text-neutral-400">people love to use.</span>
	</h1>

	<div class="mb-8 flex flex-wrap gap-2">
		{#each categories as c}
			<FilterChip active={active === c} onclick={() => (active = c)}>{c}</FilterChip>
		{/each}
	</div>

	<div class="grid gap-x-5 gap-y-10 md:grid-cols-2">
		{#each filtered as project (project.slug)}
			<ProjectCard {project} />
		{/each}
	</div>
</section>