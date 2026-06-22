<template>
	<section class="homepage__my-projects-section">
		<h2 class="title__default mb-10 homepage__section-title">MY PROJECTS</h2>
		<div
			class="homepage__projects-filter-container flex flex-wrap items-center justify-self-center justify-between gap-x-1 gap-y-3 mb-5"
		>
			<UiButtonsTertiary buttonHover="translate" class="rounded-full"
				>ALL</UiButtonsTertiary
			>
			<UiButtonsTertiary buttonHover="translate" class="rounded-full"
				>UI/UX DESIGN</UiButtonsTertiary
			>
			<UiButtonsTertiary buttonHover="translate" class="rounded-full"
				>FULLSTACK</UiButtonsTertiary
			>
			<UiButtonsTertiary buttonHover="translate" class="rounded-full"
				>FRONT-END</UiButtonsTertiary
			>
			<UiButtonsTertiary
				buttonHover="translate"
				class="rounded-full col-start-3"
				>BACK-END</UiButtonsTertiary
			>
		</div>
		<div class="homepage__my-projects-filter-container"></div>
		<div
			class="homepage__portfolio-items-container border border-idv-blue-2 flex flex-col gap-3 p-5 rounded-border-l shadow-2"
		>
			<UiCardsPortfolioItemCard
				v-for="(item, index) in portlofioItemsData"
				:key="index"
				:itemName="item.itemName"
				:itemDescription="item.itemDescription"
				:itemThumbnail="item.itemThumbnail"
			/>
		</div>
	</section>
</template>

<script setup lang="ts">
const portlofioItemsData = [
	{
		itemName: "Portfolio",
		itemDescription:
			"A full-stack learning project focused on modern web development, agile workflows, and scalable architecture.",
		itemThumbnail: "/images/portfolio/portfolio_portfolio.webp",
	},
	{
		itemName: "MicroBRsoil",
		itemDescription:
			"A bioinformatics platform that processes and analyzes biological samples through automated pipelines, helping researchers manage data, streamline workflows, and access insights more efficiently.",
		itemThumbnail: "/images/portfolio/portfolio_microbrsoil.webp",
	},
	{
		itemName: "MicroBRsoil",
		itemDescription:
			"A bioinformatics platform that processes and analyzes biological samples through automated pipelines, helping researchers manage data, streamline workflows, and access insights more efficiently.",
		itemThumbnail: "/images/portfolio/portfolio_microbrsoil.webp",
	},
];
</script>
