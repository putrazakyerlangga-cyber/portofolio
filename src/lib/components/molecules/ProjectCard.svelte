<script lang="ts">
	import type { Project } from '$lib/data/portfolio';

	let { project }: { project: Project } = $props();
</script>

<a href={project.href ?? '#'} class="group block">
	<div class="aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-200">
		<img
			src={project.image}
			alt={project.title}
			loading="lazy"
			class="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
		/>
	</div>
	<div class="mt-3 flex items-start justify-between gap-4">
		<div>
			<h3 class="text-lg font-medium tracking-tight">{project.title}</h3>
			<p class="text-sm text-neutral-500">{project.category}</p>
		</div>
		<span class="text-sm text-neutral-500">{project.year}</span>
	</div>
</a>