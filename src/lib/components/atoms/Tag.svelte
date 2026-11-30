<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		filled?: boolean;
		onclick?: () => void;
		children: Snippet;
	};

	let { filled = false, onclick, children }: Props = $props();
</script>

<button
	type="button"
	{onclick}
	aria-pressed={filled}
	class="inline-block cursor-pointer rounded-full border border-ink px-7 py-3.5 text-lg transition-colors duration-200 {filled
		? 'bg-ink text-canvas'
		: 'text-ink hover:bg-ink/10'}"
>
	{@render children()}
</button>