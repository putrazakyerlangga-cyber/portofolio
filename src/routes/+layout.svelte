<script lang="ts">
	import '../app.css';
	import MainLayout from '$templates/MainLayout.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<title>D.Nova — Product Designer</title>
	<meta name="description" content="Portfolio pribadi D.Nova, product designer." />
</svelte:head>

<MainLayout>
	{@render children()}
</MainLayout>
