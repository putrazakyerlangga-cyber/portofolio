<script lang="ts">
	import NavLink from '$atoms/NavLink.svelte';

	let { items }: { items: { label: string; href: string }[] } = $props();
</script>

<nav aria-label="Utama">
	<ul class="flex items-center gap-5">
		{#each items as item (item.href)}
			<li><NavLink href={item.href}>{item.label}</NavLink></li>
		{/each}
	</ul>
</nav>
