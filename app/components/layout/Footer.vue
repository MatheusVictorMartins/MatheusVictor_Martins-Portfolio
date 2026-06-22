<template>
	<footer class="footer__main-footer relative flex flex-col items-center">
		<CommonLogo :logo-size="0" />
		<div
			class="footer__links-main-container grid grid-cols-[0.8fr_auto] grid-rows-2 w-full mt-10 gap-5 justify-between mb-20"
		>
			<div class="footer__social-media-container flex flex-col gap-3">
				<h3 class="title__default mb-5">Social media</h3>
				<CommonFooterLink
					linkTo="https://www.instagram.com/matheus.victor_martins/"
					linkTarget="_blank"
					iconName="carbon:logo-instagram"
					linkText="Instagram"
				/>
				<CommonFooterLink
					linkTo="https://www.linkedin.com/in/matheus-victor-martins/"
					linkTarget="_blank"
					iconName="carbon:logo-linkedin"
					linkText="Linkedin"
				/>
			</div>
			<div class="footer__sections-container flex flex-col gap-3">
				<h3 class="title__default mb-5">Sections</h3>
				<CommonFooterLink
					linkTo="/#homepageHeroSection"
					iconName="none"
					linkText="Instagram"
					class="underline"
				/>
				<CommonFooterLink
					linkTo="/#homepageAboutMeSection"
					iconName="none"
					linkText="About me"
					class="underline"
				/>
				<CommonFooterLink
					linkTo="/#homepageStackSection"
					iconName="none"
					linkText="Stack"
					class="underline"
				/>
				<CommonFooterLink
					linkTo="/#homepageMyProjectsSection"
					iconName="none"
					linkText="My Projects"
					class="underline"
				/>
			</div>
			<div
				class="footer__social-media-container min-w-0 overflow-hidden flex flex-col gap-3"
			>
				<h3 class="title__default mb-5">My E-mail</h3>
				<CommonFooterLink
					linkTo="mailto:matheusvictor.profissional@gmail.com"
					iconName="carbon:email"
					linkText="matheusvictor.profissional@gmail.com"
					class="overflow-hidden text-ellipsis"
				/>
				<CommonFooterLink
					linkTo="https://www.linkedin.com/in/matheus-victor-martins/"
					iconName="carbon:email"
					linkText="matheusvictormartins782@gmail.com"
				/>
			</div>
			<div
				class="footer__sections-container flex flex-col gap-3 justify-center"
			>
				<h3 class="title__default mb-5">Languages</h3>
				<CommonFooterLink
					linkTo="/#homepageHeroSection"
					iconName="none"
					linkText="Instagram"
					class="underline"
				/>
				<CommonFooterLink
					linkTo="/#homepageAboutMeSection"
					iconName="none"
					linkText="About me"
					class="underline"
				/>
				<CommonFooterLink
					linkTo="/#homepageStackSection"
					iconName="none"
					linkText="Stack"
					class="underline"
				/>
				<CommonFooterLink
					linkTo="/#homepageMyProjectsSection"
					iconName="none"
					linkText="My Projects"
					class="underline"
				/>
			</div>
		</div>
		<div
			class="footer__final-message-container w-dvw absolute bottom-0 flex items-center justify-center py-5 bg-idv-blue-4"
		>
			<p class="text__default">
				Built and designed by
				<span class="font-semibold text-idv-orange-4"
					>Matheus Victor Martins</span
				>.
			</p>
		</div>
	</footer>
</template>
