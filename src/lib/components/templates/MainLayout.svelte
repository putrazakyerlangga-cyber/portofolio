<script lang="ts">
	import type { Snippet } from 'svelte';
	import Navbar from '$organisms/Navbar.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="min-h-screen overflow-x-clip">
	<Navbar />
	<main>
		{@render children()}
	</main>
</div>