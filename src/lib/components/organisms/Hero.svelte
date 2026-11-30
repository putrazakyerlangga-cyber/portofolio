<script lang="ts">
	import Heading from '$atoms/Heading.svelte';
	import LinkArrow from '$atoms/LinkArrow.svelte';
	import StatItem from '$molecules/StatItem.svelte';
	import SideLabel from '$molecules/SideLabel.svelte';
	import { site } from '$lib/data/site';
</script>

<section class="relative flex min-h-[calc(100vh-5.5rem)] gap-6 px-6 pb-10 md:px-10">
	<SideLabel role={site.role} year={site.year} />

	<div class="relative z-10 flex flex-1 flex-col justify-between pt-6 md:pl-16">
		<div class="flex gap-10">
			{#each site.stats as stat (stat.label)}
				<StatItem value={stat.value} label={stat.label} />
			{/each}
		</div>

		<div>
			<Heading>Hello</Heading>
			<p class="mt-4 text-sm">— {site.tagline}</p>
		</div>

		<LinkArrow href="#about" icon="down">Scroll down</LinkArrow>
	</div>

	<!-- Ganti dengan foto Anda: letakkan di static/portrait.jpg -->
	<img
		src="/rangga.jpg"
		alt="Potret {site.name}"
		class="pointer-events-none absolute right-0 bottom-0 h-[85%] max-w-[55%] object-contain object-bottom grayscale"
	/>
</section>
