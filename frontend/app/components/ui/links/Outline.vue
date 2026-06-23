<template>
	<UiLinksBase
		:linkTo="linkTo"
		:target="linkTarget"
		class="border border-txtbor-blue-3 font-medium justify-center items-center padding__y-sm rounded-border-t"
		><slot
	/></UiLinksBase>
</template>

<script setup lang="ts">
defineProps(linkProps);
</script>
