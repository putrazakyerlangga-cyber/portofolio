<script lang="ts">
	type Direction = 'up-right' | 'down';
	let { direction = 'up-right', class: className = '' }: { direction?: Direction; class?: string } =
		$props();
</script>

<svg
	class={className}
	width="12"
	height="12"
	viewBox="0 0 12 12"
	fill="none"
	stroke="currentColor"
	stroke-width="1.2"
	aria-hidden="true"
>
	{#if direction === 'down'}
		<path d="M6 1v10M2 7l4 4 4-4" />
	{:else}
		<path d="M2 10L10 2M4 2h6v6" />
	{/if}
</svg>
