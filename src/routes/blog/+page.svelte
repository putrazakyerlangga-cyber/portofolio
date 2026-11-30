<script lang="ts">
	import BlogSection from '$organisms/BlogSection.svelte';
	import ContactBand from '$organisms/ContactBand.svelte';
	import { posts } from '$lib/data/blog';
	import { site } from '$lib/data/site';
</script>

<svelte:head>
	<title>Blog — {site.name}</title>
</svelte:head>

<div class="flex flex-col gap-24 pb-10">
	<BlogSection {posts} />
	<ContactBand title="Let's work together." href="/contact" />
</div>