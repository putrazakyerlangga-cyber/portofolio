<script lang="ts">
	import { whatIDoTabs } from '$lib/data/whatIDo';

	let activeId = $state(whatIDoTabs[0].id);
	let active = $derived(whatIDoTabs.find((t) => t.id === activeId)!);
</script>

<section class="what">
	<h2>apa yang saya lakukan</h2>

	<div class="tabs">
		{#each whatIDoTabs as tab}
			<button
				class="pill"
				class:active={activeId === tab.id}
				onclick={() => (activeId = tab.id)}
			>
				{tab.label}
			</button>
		{/each}
	</div>

	<div class="content">
		<span class="label">(BIO)</span>
		<div>
			<p class="heading">{active.heading}</p>
			<p class="text">{active.text}</p>

			{#if active.items}
				<ul class="items">
					{#each active.items as item, i}
						<li>
							<span class="num">0{i + 1}</span>
							<div>
								<h3>{item.title}</h3>
								<p>{item.desc}</p>
							</div>
						</li>
					{/each}
				</ul>
			{/if}
		</div>
	</div>
</section>

<style>
	.what { background: #f3f3f3; color: #1a1a1a; padding: 80px 92px; }
	h2 { font-size: 72px; font-weight: 300; margin: 0 0 40px; }
	.tabs { display: flex; flex-wrap: wrap; gap: 18px; }
	.pill {
		padding: 24px 38px;
		border: 1px solid #1a1a1a;
		border-radius: 999px;
		background: transparent;
		color: #1a1a1a;
		font-size: 24px;
		cursor: pointer;
	}
	.pill:hover { background: #e4e4e4; }
	.pill.active { background: #1a1a1a; color: #fff; }
	.content { display: grid; grid-template-columns: 1fr 2fr; margin-top: 120px; }
	.label { font-size: 15px; color: #777; }
	.heading { font-size: 42px; line-height: 1.3; letter-spacing: -0.03em; margin: 0 0 32px; }
	.text { font-size: 20px; line-height: 1.75; color: #888; max-width: 780px; margin: 0; }
	.items { list-style: none; padding: 0; margin: 56px 0 0; border-top: 1px solid #d0d0d0; }
	.items li { display: flex; gap: 32px; padding: 24px 0; border-bottom: 1px solid #d0d0d0; }
	.num { color: #888; font-size: 15px; padding-top: 6px; }
	.items h3 { margin: 0 0 6px; font-size: 24px; font-weight: 500; }
	.items p { margin: 0; color: #888; font-size: 18px; }
</style>