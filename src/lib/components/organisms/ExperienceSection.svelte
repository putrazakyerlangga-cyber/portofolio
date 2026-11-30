<script lang="ts">
	import SectionTitle from '$molecules/SectionTitle.svelte';
	import ExperienceItem from '$molecules/ExperienceItem.svelte';

	let {
		items
	}: { items: { year: string; role: string; company: string; href?: string }[] } = $props();
</script>

<section class="px-6 md:px-16">
	<SectionTitle label="(Experience)" title="Tempat aku bekerja" />
	<div class="border-b border-line">
		{#each items as item (item.year + item.company)}
			<ExperienceItem {...item} />
		{/each}
	</div>
</section>