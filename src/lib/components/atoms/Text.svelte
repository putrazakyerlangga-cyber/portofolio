<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		as?: 'p' | 'span';
		size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';
		tone?: 'default' | 'muted';
		children: Snippet;
		class?: string;
	};

	let { as = 'p', size = 'sm', tone = 'default', children, class: className = '' }: Props = $props();

	const sizes = {
		xs: 'text-xs',
		sm: 'text-sm',
		base: 'text-base leading-relaxed',
		lg: 'text-xl',
		xl: 'text-2xl lfeading-snug tracking-tight md:text-3xl'
	};
	const tones = { default: 'text-ink', muted: 'text-muted' };
</script>

<svelte:element this={as} class="{sizes[size]} {tones[tone]} {className}">
	{@render children()}
</svelte:element>