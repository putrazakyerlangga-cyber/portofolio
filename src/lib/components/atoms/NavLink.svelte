<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = { href: string; active?: boolean; children: Snippet; class?: string };

	let { href, active = false, children, class: className = '' }: Props = $props();
</script>

<a
	{href}
	aria-current={active ? 'page' : undefined}
	class="text-xs text-ink underline-offset-4 transition-opacity hover:opacity-60 {active
		? 'underline'
		: ''} {className}"
>
	{@render children()}
</a>