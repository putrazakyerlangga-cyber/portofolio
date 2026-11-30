<script lang="ts">
	import Heading from '$atoms/Heading.svelte';
	import Text from '$atoms/Text.svelte';
	import ArrowIcon from '$atoms/ArrowIcon.svelte';

	let { title, href }: { title: string; href: string } = $props();
</script>

<section class="mx-4 rounded-[2.25rem] bg-ink px-8 py-20 text-canvas md:mx-10 md:px-16 md:py-24">
	<div class="flex items-end justify-between gap-6">
		<div>
			<Text size="xs" tone="muted" class="mb-5 uppercase tracking-widest">(Contact)</Text>
			<Heading as="h2" size="headline" class="max-w-3xl">{title}</Heading>
		</div>
		<a
			{href}
			aria-label="Hubungi saya"
			class="flex size-24 shrink-0 items-center justify-center rounded-full bg-canvas text-ink transition-transform hover:scale-105 md:size-32"
		>
			<ArrowIcon class="size-8 md:size-12" />
		</a>
	</div>
</section>