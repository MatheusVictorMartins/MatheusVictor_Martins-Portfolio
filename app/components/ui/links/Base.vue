<template>
	<NuxtLink
		:to="linkTo"
		:target="linkTarget === '_blank' ? '_blank' : undefined"
		class="link__default"
		><slot
	/></NuxtLink>
</template>

<script setup lang="ts">
defineProps(linkProps);
</script>
