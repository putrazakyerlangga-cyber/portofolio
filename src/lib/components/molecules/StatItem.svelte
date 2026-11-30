<script lang="ts">
	import Heading from '$atoms/Heading.svelte';

	let { value, label }: { value: number; label: string } = $props();
</script>

<div>
	<Heading as="p" size="stat">
		<sup class="mr-0.5 align-top text-base">+</sup>{value}
	</Heading>
	<p class="mt-1 pl-3 text-xs text-muted">{label}</p>
</div>
