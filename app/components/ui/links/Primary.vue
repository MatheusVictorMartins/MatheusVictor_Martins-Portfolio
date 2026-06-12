<template>
	<UiLinksBase
		:linkTo="linkTo"
		:linkTarget="linkTarget"
		class="w-full items-center justify-center padding__y-sm bg-linear-blue-1 rounded-border-t font-medium"
	>
		<slot />
	</UiLinksBase>
</template>

<script setup lang="ts">
defineProps(linkProps);
</script>
