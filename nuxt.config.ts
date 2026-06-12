// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	app: {
		head: {
			title: "MatheusVictor_Martins",
			htmlAttrs: { lang: "en" },
		},
	},
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	css: [
		"~/assets/css/fonts.css",
		"~/assets/css/main.css",
		"animate.css/animate.min.css",
	],
	modules: ["@nuxt/ui", "@vueuse/nuxt", "@tsparticles/nuxt4"],
});
