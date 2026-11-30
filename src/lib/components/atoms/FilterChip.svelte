<script lang="ts">
	import type { Snippet } from 'svelte';

	let { active = false, onclick, children }: {
		active?: boolean;
		onclick?: () => void;
		children: Snippet;
	} = $props();
</script>

<button
	type="button"
	{onclick}
	class="rounded-full border px-4 py-1.5 text-sm transition
		{active
		? 'border-black bg-black text-white'
		: 'border-black/20 text-neutral-600 hover:border-black/50'}"
>
	{@render children()}
</button>