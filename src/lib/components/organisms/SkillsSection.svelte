
<script lang="ts">
	import SectionTitle from '$molecules/SectionTitle.svelte';

	let { skills }: { skills: { name: string; description: string }[] } = $props();

	let activeIndex = $state(0);
	let active = $derived(skills[activeIndex]);
</script>

<section class="px-6 md:px-16">
	<SectionTitle label="(Skills)" title="apa yang aku lakukan" />

	<ul class="flex flex-wrap gap-3.5">
		{#each skills as skill, i (skill.name)}
			<li>
				<button
					type="button"
					onclick={() => (activeIndex = i)}
					class="cursor-pointer rounded-full border border-neutral-900 px-9 py-5 text-xl transition-colors md:py-6 md:text-2xl
						{i === activeIndex
							? 'bg-neutral-900 text-white'
							: 'bg-transparent text-neutral-900 hover:bg-neutral-200'}"
				>
					{skill.name}
				</button>
			</li>
		{/each}
	</ul>

	{#key activeIndex}
		<div class="fade mt-20 grid gap-6 md:grid-cols-[1fr_2fr]">
			<!-- BIO + FOTO DI KIRI -->
			<div>
				<span class="text-sm text-neutral-500">(BIO)</span>

				<img
					src={
						activeIndex === 0
							? '/nova-pay.jpg'
							: activeIndex === 1
								? '/kitchenette.jpg'
								: activeIndex === 2
									? '/ranga.jpg'
									: '/ranggga.jpg'
					}
					alt={active.name}
					class="mt-6 w-full max-w-sm rounded-2xl object-cover"
				/>
			</div>

			<!-- JUDUL + DESKRIPSI DI KANAN -->
			<div>
				<h3 class="text-3xl leading-tight tracking-tight md:text-5xl">
					{active.name}
				</h3>

				<p class="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-500">
					{active.description}
				</p>
			</div>
		</div>
	{/key}
</section>

<style>
	.fade {
		animation: fade 0.35s ease;
	}

	@keyframes fade {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}
</style>
