<script lang="ts">
	import Heading from '$atoms/Heading.svelte';
	import Text from '$atoms/Text.svelte';

	let { label, title }: { label: string; title: string } = $props();
</script>

<div class="mb-10">
	<Text size="xs" tone="muted" class="mb-3 uppercase tracking-widest">{label}</Text>
	<Heading as="h2" size="title">{title}</Heading>
</div>