<script lang="ts">
	import PostCard from '$molecules/PostCard.svelte';
	import type { Post } from '$lib/data/blog';

	let { posts }: { posts: Post[] } = $props();
</script>

<section id="blog" class="px-6 md:px-16">
	<p class="mb-3 text-xs tracking-widest text-neutral-500">(BLOG)</p>

	<h1 class="mb-14 text-5xl leading-[1.02] tracking-tighter md:text-7xl">
		Notes on design <span class="text-neutral-400">and building.</span>
	</h1>

	<div class="grid gap-x-5 gap-y-14 md:grid-cols-2">
		{#each posts as post (post.slug)}
			<PostCard {post} />
		{/each}
	</div>
</section>