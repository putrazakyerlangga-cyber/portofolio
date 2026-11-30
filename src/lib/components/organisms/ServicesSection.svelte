<script lang="ts">
	import ServiceItem from '$molecules/ServiceItem.svelte';
	import type { Service } from '$lib/data/services';

	let { services }: { services: Service[] } = $props();
</script>

<section id="services" class="px-6 md:px-16">
	<p class="mb-3 text-xs tracking-widest text-neutral-500">(SERVICES)</p>

	<h1 class="mb-14 text-5xl leading-[1.02] tracking-tighter md:text-7xl">
		What I can do <span class="text-neutral-400">for your product.</span>
	</h1>

	<div>
		{#each services as service (service.number)}
			<ServiceItem {service} />
		{/each}
	</div>
</section>