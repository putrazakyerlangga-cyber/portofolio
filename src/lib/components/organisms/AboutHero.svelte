<script lang="ts">
	import Heading from '$atoms/Heading.svelte';
	import Text from '$atoms/Text.svelte';
	import Image from '$atoms/Image.svelte';
	import StatItem from '$molecules/StatItem.svelte';

	// headline dipecah per bagian supaya sebagian kata bisa diberi warna abu-abu
	type Part = { text: string; muted?: boolean };
	type Props = {
		headline: Part[];
		stats: { value: number; label: string }[];
		photo: string;
		name: string;
		status: string;
	};

	let { headline, stats, photo, name, status }: Props = $props();
</script>

<section class="grid gap-12 px-6 pt-14 md:grid-cols-[1.25fr_1fr] md:items-end md:gap-16 md:px-16">
	<div>
		<Text size="xs" tone="muted" class="mb-6 uppercase tracking-widest">(About)</Text>
		<Heading size="headline">
			{#each headline as part}
				<span class={part.muted ? 'text-muted' : ''}>{part.text}{' '}</span>
			{/each}
		</Heading>
		<div class="mt-14 flex gap-14">
			{#each stats as stat (stat.label)}
				<StatItem value={stat.value} label={stat.label} />
			{/each}
		</div>
	</div>

	<div
		class="relative h-[34rem] overflow-hidden rounded-[1.75rem] bg-linear-to-b from-neutral-200 to-neutral-400"
	>
		<Image
			src={photo}
			alt="Potret {name}"
			loading="eager"
			class="size-full object-cover object-top grayscale"
		/>
		<span
			class="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-canvas/90 px-4 py-2.5"
		>
			<span class="size-2 rounded-full bg-green-600"></span>
			<Text as="span" size="xs">{status}</Text>
		</span>
	</div>
</section>