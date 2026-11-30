<script lang="ts">
	import type { Snippet } from 'svelte';
	import ArrowIcon from '$atoms/ArrowIcon.svelte';

	type Props = {
		href: string;
		icon?: 'up-right' | 'down';
		children: Snippet;
	};

	let { href, icon = 'up-right', children }: Props = $props();
</script>

<a
	{href}
	class="inline-flex items-center gap-1.5 text-xs underline-offset-4 transition-opacity hover:opacity-60"
>
	<span class="underline">{@render children()}</span>
	<ArrowIcon direction={icon} />
</a>
