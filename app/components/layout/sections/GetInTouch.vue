<template>
	<section class="homepage__main-section">
		<div class="homepage__title-container flex flex-col gap-5">
			<h2 class="title__default homepage__section-title">GET IN TOUCH</h2>
			<p class="text__default text-center">
				Interested in working together, discussing a project, or exploring new
				opportunities? Feel free to reach out.
			</p>
		</div>

		<UiFormsInputBase
			:label-create="false"
			input-id="getInTouchInputId"
			input-name="getInTouchInput"
			:input-required="false"
		/>
	</section>
</template>
