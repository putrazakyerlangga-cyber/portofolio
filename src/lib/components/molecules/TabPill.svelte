<script lang="ts">
	let {
		label,
		active = false,
		onclick
	}: { label: string; active?: boolean; onclick: () => void } = $props();
</script>

<button class="pill" class:active {onclick}>{label}</button>

<style>
	.pill {
		padding: 24px 38px;
		border: 1px solid #1a1a1a;
		border-radius: 999px;
		background: transparent;
		color: #1a1a1a;
		font-size: 24px;
		cursor: pointer;
		transition: background 0.2s, color 0.2s;
	}
	.pill:hover { background: #e4e4e4; }
	.pill.active { background: #1a1a1a; color: #fff; }
</style>