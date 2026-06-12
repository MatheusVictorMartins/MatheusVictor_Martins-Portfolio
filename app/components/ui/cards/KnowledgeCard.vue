<template>
	<article
		class="flex flex-col padding__md border border-txtbor-blue-3 bg-linear-blue-4 rounded-border-l items-center text-center gap-10 pb-10"
	>
		<div
			class="knowledgeCard__head-container relative flex flex-col gap-5 items-center w-full"
		>
			<Icon :name="cardIcon" class="icon__default text-icon-lg" />
			<h3 class="title__default">{{ cardTitle }}</h3>
			<p class="text__default">{{ cardSubtitle }}</p>
			<div class="line__horizontal w-[15%]" />
		</div>

		<div class="knowledgeCard__body-container">
			<p class="text__default">{{ cardText }}</p>
		</div>
	</article>
</template>

<script setup lang="ts">
defineProps({
	cardIcon: { type: String, default: "carbon:hashtag" },
	cardTitle: String,
	cardSubtitle: String,
	cardText: String,
});
</script>
