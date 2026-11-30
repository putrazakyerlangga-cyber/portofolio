<script lang="ts">
	let { role, year }: { role: string; year: number } = $props();
</script>

<div class="hidden h-full flex-col items-center justify-between text-xs text-muted md:flex">
	<span class="[writing-mode:vertical-rl] rotate-180">{role}</span>
	<span class="my-6 w-px flex-1 bg-line"></span>
	<span class="[writing-mode:vertical-rl] rotate-180">{year}</span>
</div>
