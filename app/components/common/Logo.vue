<template>
	<span
		class="logo__main-span font-title text-txtbor-blue-2"
		:class="{
			'text-title-sm': logoSize === 0,
			'text-title-md': logoSize === 1,
			'text-title-lg': logoSize === 2,
		}"
		>&lt;MV_M/&gt;</span
	>
</template>

<script setup lang="ts">
defineProps({
	logoSize: { type: Number, default: 0 },
});
</script>
