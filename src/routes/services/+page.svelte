<script lang="ts">
	import ServicesSection from '$organisms/ServicesSection.svelte';
	import ContactBand from '$organisms/ContactBand.svelte';
	import { services } from '$lib/data/services';
	import { site } from '$lib/data/site';
</script>

<svelte:head>
	<title>Services — {site.name}</title>
</svelte:head>

<div class="flex flex-col gap-24 pb-10">
	<ServicesSection {services} />
	<ContactBand title="Let's work together." href="/contact" />
</div>