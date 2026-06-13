<template>
	<article class="stackCard__article">
		<ul class="grid grid-rows-3 grid-cols-3">
			<CommonStackItem
				v-for="(item, index) in stackIcons"
				:key="index"
				:stackIcon="item"
			/>
		</ul>
		<h3 class="title__default">{{ stackTitle }}</h3>
		<p class="text__default">{{ stackText }}</p>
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
