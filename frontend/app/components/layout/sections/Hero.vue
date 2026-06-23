<template>
	<section
		class="relative flex flex-col min-h-[calc(100dvh-var(--header-height))] items-center justify-center decoration__radial-effect-1-bottom-center"
	>
		<ClientOnly>
			<vue-particles
				id="homepage__tsparticles"
				class="h-[calc(100dvh+var(--header-height))] w-full absolute -z-999"
				:options="options"
				@particles-loaded="particlesLoaded""
			/>
		</ClientOnly>
		<div class="homepage__title-container flex flex-col gap-5 h-full">
			<h1 class="title__default text-center">Hello! My name is Matheus.</h1>
			<p
				class="text__default text-center text-text-xl text-txtbor-blue-1 font-light"
			>
				I'm a Full-Stack Developer and Web Designer. I build digital solutions
				that balance performance, usability, and aesthetics.
			</p>
		</div>
		<div class="absolute homepage__social-links-container flex gap-5 bottom-20">
			<UiLinksBase
				linkTo="https://github.com/MatheusVictorMartins"
				linkTarget="_blank"
				><Icon
					name="carbon:logo-github"
					class="icon__default text-icon-lg text-txtbor-blue-1"
			/></UiLinksBase>
			<UiLinksBase
				linkTo="https://www.linkedin.com/in/matheus-victor-martins/"
				linkTarget="_blank"
				><Icon
					name="carbon:logo-linkedin"
					class="icon__default text-icon-lg text-txtbor-blue-1"
			/></UiLinksBase>
			<UiLinksBase linkTo="mailto:matheusvictor.profissional@gmail.com"
				><Icon
					name="carbon:email"
					class="icon__default text-icon-lg text-txtbor-blue-1"
			/></UiLinksBase>
		</div>
	</section>
</template>

<script setup lang="ts"></script>
