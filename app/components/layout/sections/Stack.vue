<template>
	<section class="homepage__stack-section flex flex-col">
		<h2 class="title__default">STACK</h2>
		<UiCardsStackCard
			v-for="(item, index) in stackData"
			:key="index"
			:stackIcons="item.stackIcons"
			:stackTitle="item.stackTitle"
			:stackText="item.stackText"
		/>
	</section>
</template>

<script setup lang="ts">
const stackData = [
	{
		stackIcons: [
			"skill-icons:html",
			"skill-icons:css",
			"skill-icons:javascript",
			"skill-icons:vuejs-light",
			"skill-icons:react-light",
			"skill-icons:nuxtjs-light",
			"skill-icons:typescript",
		],
		stackTitle: "Front-end Development",
		stackText:
			"Creating modern web experiences with clean code, responsive layouts, and performance-focused development.",
	},
];
</script>
