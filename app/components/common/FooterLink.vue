<template>
	<UiLinksBase
		class="footerLink min-w-0"
		:linkTo="linkTo"
		:linkTarget="linkTarget"
		><Icon
			v-if="iconName != 'none'"
			:name="iconName"
			class="icon__default shrink-0"
		/>
		<span class="text__default truncate">{{ linkText }}</span>
	</UiLinksBase>
</template>

<script setup lang="ts">
defineProps({
	iconName: { type: String, default: "carbon:email" },
	linkText: { type: String, default: "Footer" },
	linkTo: { type: String, default: "/" },
	linkTarget: { type: String, default: undefined },
});
</script>
