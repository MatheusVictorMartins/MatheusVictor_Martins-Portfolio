<template>
	<div
		class="layoutDefault__main-container px-5 pt-5 min-h-dvh grid grid-rows-[auto_1fr]"
	>
		<LayoutHeader ref="header" />
		<main class="layoutDefault__main min-w-0">
			<slot />
		</main>
	</div>
</template>

<script setup lang="ts">
const el = useTemplateRef("header");
const { height } = useElementSize(el);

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
