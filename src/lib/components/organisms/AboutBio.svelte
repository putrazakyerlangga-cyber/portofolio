<script lang="ts">
	import Text from '$atoms/Text.svelte';

	let { lead, detail }: { lead: string; detail: string } = $props();
</script>

<section class="grid gap-6 px-6 md:grid-cols-[1fr_2fr] md:gap-16 md:px-16">

	<!-- Kolom kiri: Label BIO + Foto -->
	<div class="flex flex-col gap-6">
		<Text size="xs" tone="muted" class="uppercase tracking-widest">
			(Bio)
		</Text>

		<div class="w-full max-w-sm overflow-hidden rounded-2xl">
			<img
				src="/rangga3.jpg"
				alt="Foto profil Rangga"
				class="w-full object-cover grayscale transition duration-500 hover:grayscale-0"
			/>
		</div>
	</div>

	<!-- Kolom kanan: Isi Bio -->
	<div class="space-y-6">
		<Text size="xl">
			{lead}
		</Text>

		<Text size="base" tone="muted" class="max-w-xl">
			{detail}
		</Text>
	</div>

</section>