<script lang="ts">
	import type { Post } from '$lib/data/blog';

	let { post }: { post: Post } = $props();

	const tanggal = $derived(
		new Date(post.date).toLocaleDateString('id-ID', {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		})
	);
</script>

<a href="/blog/{post.slug}" class="group block">
	<div class="aspect-[16/10] overflow-hidden rounded-3xl bg-neutral-200">
		<img
			src={post.image}
			alt={post.title}
			loading="lazy"
			class="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
		/>
	</div>

	<div class="mt-4 flex items-center gap-3 text-sm text-neutral-500">
		<span class="rounded-full border border-black/20 px-3 py-0.5">{post.category}</span>
		<span>{tanggal}</span>
		<span>· {post.readTime} min</span>
	</div>

	<h3 class="mt-3 text-2xl font-medium tracking-tight">{post.title}</h3>
	<p class="mt-2 max-w-md text-neutral-600">{post.excerpt}</p>
</a>