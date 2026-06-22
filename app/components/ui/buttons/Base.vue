<template>
	<button
		class="baseButton__main-button button__default"
		:type="buttonType"
		:disabled="buttonDisabled"
	>
		<slot />
	</button>
</template>

<script setup lang="ts">
defineProps(buttonsProps);
</script>
