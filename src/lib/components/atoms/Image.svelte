<script lang="ts">
	type Props = {
		src: string;
		alt: string;
		loading?: 'lazy' | 'eager';
		class?: string;
	};

	let { src, alt, loading = 'lazy', class: className = '' }: Props = $props();
</script>

<img {src} {alt} {loading} class={className} />