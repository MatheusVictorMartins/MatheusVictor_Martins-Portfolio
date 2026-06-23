<template>
	<li class="stackItem__list-item p-4 border border-idv-blue-2 rounded-full">
		<Icon :name="stackIcon" class="text-icon-lg" />
	</li>
</template>

<script setup lang="ts">
defineProps({
	stackIcon: { type: String, default: "skill-icons:html" },
});
</script>
