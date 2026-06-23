<template>
	<div
		class="layoutDefault__main-container min-h-dvh grid grid-rows-[auto_1fr]"
	>
		<LayoutHeader ref="el" />
		<main class="layoutDefault__main min-w-0 px-5">
			<slot />
		</main>
		<LayoutFooter class="mt-20" />
	</div>
</template>

<script setup lang="ts">
import { useElementSize } from "@vueuse/core";
import { useTemplateRef } from "vue";
const el = useTemplateRef("el");
const { height } = useElementSize(
	el,
	{ width: 0, height: 0 },
	{ box: "border-box" },
);
onMounted(() => {
	watch(
		height,
		async (h) => {
			document.documentElement.style.setProperty(
				"--header-height",
				`${Math.ceil(h)}px`,
			);
		},
		{ immediate: true },
	);
});
</script>
