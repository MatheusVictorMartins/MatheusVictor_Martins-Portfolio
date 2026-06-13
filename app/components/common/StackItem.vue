<template>
	<li class="stackItem__list-item">
		<Icon :name="stackIcon" class="text-icon-xl" />
	</li>
</template>

<script setup lang="ts">
defineProps({
	stackIcon: { type: String, default: "skill-icons:html" },
});
</script>
