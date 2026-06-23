<template>
	<div class="inputBase__container">
		<label v-show="labelCreate" :for="inputId">{{ labelText }}</label>
		<input
			:type="inputType"
			:name="inputName"
			:id="inputId"
			:required="inputRequired"
			:placeholder="inputPlaceholder"
		/>
	</div>
</template>

<script setup lang="ts">
defineProps({
	inputType: { type: String, default: "text" },
	inputPlaceholder: { type: String, default: undefined },
	inputName: String,
	inputId: String,
	inputRequired: { type: Boolean, default: true },
	labelText: { type: String, default: "Label" },
	labelCreate: { type: Boolean, default: true },
});
</script>
