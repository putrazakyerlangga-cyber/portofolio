<script lang="ts">
	import Heading from '$atoms/Heading.svelte';
	import Text from '$atoms/Text.svelte';
	import ArrowIcon from '$atoms/ArrowIcon.svelte';

	let { title, href }: { title: string; href?: string } = $props();

	// GANTI dengan kontak Anda yang sebenarnya
	const contacts = [
		{ label: 'Email', value: 'emailanda@gmail.com', link: 'mailto:emailanda@gmail.com' },
		{ label: 'WhatsApp', value: '+62 812 3456 7890', link: 'https://wa.me/6281234567890' },
		{ label: 'LinkedIn', value: 'linkedin.com/in/username', link: 'https://linkedin.com/in/username' },
		{ label: 'Instagram', value: '@username', link: 'https://instagram.com/username' }
	];

	let dialog: HTMLDialogElement;

	function openContact() {
		dialog.showModal();
	}

	function closeContact() {
		dialog.close();
	}

	function onBackdropClick(e: MouseEvent) {
		if (e.target === dialog) dialog.close();
	}
</script>

<section class="mx-4 rounded-[2.25rem] bg-ink px-8 py-20 text-canvas md:mx-10 md:px-16 md:py-24">
	<div class="flex items-end justify-between gap-6">
		<div>
			<Text size="xs" tone="muted" class="mb-5 uppercase tracking-widest">(Contact)</Text>
			<Heading as="h2" size="headline" class="max-w-3xl">{title}</Heading>
		</div>
		<button
			type="button"
			onclick={openContact}
			aria-label="Hubungi saya"
			aria-haspopup="dialog"
			class="flex size-24 shrink-0 cursor-pointer items-center justify-center rounded-full bg-canvas text-ink transition-transform hover:scale-105 md:size-32"
		>
			<ArrowIcon class="size-8 md:size-12" />
		</button>
	</div>
</section>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	onclick={onBackdropClick}
	aria-labelledby="contact-title"
	class="m-auto w-[calc(100%-2rem)] max-w-lg rounded-[2rem] bg-canvas p-0 text-ink backdrop:bg-black/60 backdrop:backdrop-blur-sm"
>
	<div class="flex flex-col gap-8 p-8 md:p-10">
		<div class="flex items-start justify-between gap-6">
			<div>
				<Text size="xs" tone="muted" class="mb-3 uppercase tracking-widest">(Contact)</Text>
				<h3 id="contact-title" class="text-3xl font-light tracking-tight md:text-4xl">
					Hubungi saya
				</h3>
			</div>
			<button
				type="button"
				onclick={closeContact}
				aria-label="Tutup"
				class="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-neutral-200 text-xl leading-none transition-colors hover:bg-neutral-300"
			>
				×
			</button>
		</div>

		<ul class="flex flex-col border-t border-neutral-300">
			{#each contacts as c}
				<li class="border-b border-neutral-300">
					<a
						href={c.link}
						target={c.link.startsWith('mailto:') ? undefined : '_blank'}
						rel="noreferrer"
						class="flex items-center justify-between gap-4 py-5 transition-opacity hover:opacity-60"
					>
						<span class="text-sm text-neutral-500 uppercase">{c.label}</span>
						<span class="text-lg">{c.value}</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</dialog>