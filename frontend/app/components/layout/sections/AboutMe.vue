<template>
	<section class="homepage__about-me-section flex flex-col gap-10">
		<div class="homepage__aboutme-main-container flex flex-col gap-10">
			<h2
				id="homepage__about_me_title"
				class="homepage__section-title title__default"
			>
				About me
			</h2>
			<p
				class="homepage__about-me-text text__default text-text-lg text-center text-txtbor-blue-1 font-light"
			>
				Full Stack Developer and web Designer passionate about turning ideas
				into digital products. Currently pursuing a degree in Computer
				Engineering, I contribute to research projects focused on Artificial
				Intelligence, web development, and social impact.
			</p>
		</div>
		<div class="homepage__aboutme-links-container flex flex-col gap-5">
			<UiLinksPrimary>Take a look at my projects!</UiLinksPrimary>
			<UiLinksOutline>Check my stack</UiLinksOutline>
		</div>
		<div class="homepage__aboutme-knowledge-container flex flex-col gap-5">
			<UiCardsKnowledgeCard
				v-for="(item, index) in cardData"
				:key="index"
				:cardTitle="item.cardTitle"
				:cardSubtitle="item.cardSubtitle"
				:cardText="item.cardText"
				:cardIcon="item.cardIcon"
			/>
		</div>
	</section>
</template>

<script setup lang="ts">
const cardData = [
	{
		cardTitle: "UI/UX Design",
		cardSubtitle: "Designing intuitive and user-centered experiences.",
		cardText:
			"Transforming ideas into clear, accessible, and visually engaging ,interfaces through research, prototyping, and modern design principles.",
		cardIcon: "carbon:gui",
	},
	{
		cardTitle: "Fullstack Development",
		cardSubtitle: "Building scalable and efficient web applications.",
		cardText:
			"Developing end-to-end solutions with modern technologies, from responsive front-end interfaces to robust back-end systems and APIs.",
		cardIcon: "carbon:code",
	},
];
</script>
