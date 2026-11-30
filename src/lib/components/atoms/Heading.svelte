<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		as?: 'h1' | 'h2' | 'h3' | 'p';
		size?: 'display' | 'headline' | 'title' | 'stat';
		children: Snippet;
		class?: string;
	};

	let { as = 'h1', size = 'display', children, class: className = '' }: Props = $props();

	const sizes = {
		display: 'text-[clamp(6rem,18vw,15rem)] leading-[0.8] font-light tracking-tighter',
		headline: 'text-5xl leading-[0.95] font-light tracking-[-0.04em] md:text-[6.5rem]',
		title: 'text-4xl font-light tracking-tight md:text-6xl',
		stat: 'text-4xl font-light'
	};
</script>

<svelte:element this={as} class="{sizes[size]} {className}">
	{@render children()}
</svelte:element>