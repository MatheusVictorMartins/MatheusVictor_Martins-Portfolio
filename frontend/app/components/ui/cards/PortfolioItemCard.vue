<template>
	<article
		class="portfolioItemCard__article flex flex-col max-h-60 h-60 border border-idv-blue-2 rounded-border-l px-3 py-5 bg-center bg-cover shadow-1"
		:style="{ backgroundImage: `url(${itemThumbnail})` }"
	>
		<div
			class="flex flex-col p-3 bg-idv-blue-1/50 border border-idv-blue-2 backdrop-blur-md rounded-border-t self-center mt-auto max-w-full w-full gap-1"
		>
			<h3 class="title__default font-text font-semibold">{{ itemName }}</h3>
			<p class="text__default">{{ itemDescription }}</p>
		</div>
	</article>
</template>

<script setup lang="ts">
defineProps({
	itemName: { type: String, default: "Undefined" },
	itemDescription: { type: String, default: "No description" },
	itemThumbnail: { type: String, default: undefined },
});
</script>
