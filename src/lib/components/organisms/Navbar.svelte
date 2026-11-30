<script lang="ts">
	import Logo from '$atoms/Logo.svelte';
	import LinkArrow from '$atoms/LinkArrow.svelte';
	import NavLinks from '$molecules/NavLinks.svelte';
	import { site } from '$lib/data/site';
</script>

<header
	class="sticky top-0 z-50 flex items-center justify-between bg-canvas/80 px-6 py-5 backdrop-blur-md md:px-10"
>
	<div class="flex items-center gap-10">
		<a href="/" aria-label="Beranda"><Logo /></a>
		<div class="hidden sm:block">
			<NavLinks items={site.nav} />
		</div>
	</div>
	<LinkArrow href={site.cta.href}>{site.cta.label}</LinkArrow>
</header>