<script lang="ts">
	import Text from '$atoms/Text.svelte';
	import ArrowIcon from '$atoms/ArrowIcon.svelte';
    import NavLink from '$atoms/NavLink.svelte';

	let { year, role, company }: { year: string; role: string; company: string } = $props();
</script>

<!-- "group" membuat anak-anaknya bisa bereaksi saat BARIS ini di-hover (group-hover:) -->
<div
	class="group grid grid-cols-1 items-center gap-1 rounded-2xl border-t border-line py-6 transition-all duration-200 hover:bg-black/5 hover:px-5 md:grid-cols-[12rem_1fr_1fr_2rem] md:gap-6"
>
	<Text size="lg" tone="muted" class="transition-colors group-hover:text-ink">{year}</Text>
	<Text size="lg" tone="muted" class="transition-colors group-hover:text-ink">{role}</Text>
	<Text size="lg" tone="muted" class="transition-colors group-hover:text-ink">{company}</Text>
	<NavLink href={`/project?id=${encodeURIComponent(company)}`}>
	<ArrowIcon class="hidden size-5 opacity-0 transition-opacity group-hover:opacity-100 md:block" />
</NavLink>
</div>