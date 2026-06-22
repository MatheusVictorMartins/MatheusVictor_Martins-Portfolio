<template>
	<article
		class="stackCard__article max-w-full border border-idv-blue-2 p-5 rounded-border-l flex flex-col items-center text-center gap-10"
	>
		<ul class="flex flex-wrap gap-4 items-center justify-center w-fit">
			<CommonStackItem
				v-for="(item, index) in stackIcons"
				:key="index"
				:stackIcon="item"
			/>
		</ul>
		<div class="stackCard__text-container flex flex-col gap-5">
			<h3 class="title__default font-semibold">{{ stackTitle }}</h3>
			<p class="text__default text-txtbor-blue-1">{{ stackText }}</p>
		</div>
	</article>
</template>

<script setup lang="ts">
import type { PropType } from "vue";

defineProps({
	stackIcons: {
		type: Array as PropType<string[]>,
		default: () => ["skill-icons:css", "skill-icons:html"],
	},
	stackTitle: String,
	stackText: String,
});
</script>
