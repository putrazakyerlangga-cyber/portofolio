<script lang="ts">
	import AboutHero from '$organisms/AboutHero.svelte';
	import SkillsMarquee from '$organisms/SkillsMarquee.svelte';
	import AboutBio from '$organisms/AboutBio.svelte';
	import ExperienceSection from '$organisms/ExperienceSection.svelte';
	import SkillsSection from '$organisms/SkillsSection.svelte';
	import ContactBand from '$organisms/ContactBand.svelte';
	import { about } from '$lib/data/about';
</script>

<svelte:head>
	<title>About — {about.name}</title>
</svelte:head>

<div class="flex flex-col gap-24 pb-10">
	<AboutHero
		headline={about.headline}
		stats={about.stats}
		photo={about.photo}
		name={about.name}
		status={about.status}
	/>
	<SkillsMarquee items={about.skills.map((s) => s.name)} />
	<AboutBio lead={about.lead} detail={about.detail} />
	<ExperienceSection items={about.pengalaman} />
	<SkillsSection skills={about.skills} />
	<ContactBand title="Let's work together." href="/contact" />
</div>