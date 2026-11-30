<script lang="ts">
	import type { Service } from '$lib/data/services';

	let { service }: { service: Service } = $props();
</script>

<article
	class="grid gap-4 border-t border-black/15 py-8 md:grid-cols-[80px_1fr_1fr] md:gap-10"
>
	<span class="text-sm text-neutral-500">{service.number}</span>

	<div>
		<h3 class="text-2xl font-medium tracking-tight md:text-3xl">{service.title}</h3>
		<p class="mt-3 max-w-md text-neutral-600">{service.description}</p>
	</div>

	<ul class="flex flex-wrap content-start gap-2">
		{#each service.items as item}
			<li class="rounded-full border border-black/20 px-3 py-1 text-sm text-neutral-600">
				{item}
			</li>
		{/each}
	</ul>
</article>