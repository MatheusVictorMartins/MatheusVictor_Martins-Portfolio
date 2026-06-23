<template>
	<UiButtonsBase
		class="border border-idv-blue-2 hover:bg-idv-blue-2 p-5"
		:class="{
			'hover:-translate-y-2 transition-all': buttonHover === 'translate',
		}"
		:buttonType="buttonType"
		:buttonDisabled="buttonDisabled"
		><slot
	/></UiButtonsBase>
</template>

<script setup lang="ts">
defineProps(buttonsProps);
</script>
