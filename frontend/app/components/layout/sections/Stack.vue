<template>
	<section class="homepage__stack-section flex flex-col items-center">
		<h2 class="title__default mb-10">STACK</h2>
		<div class="homepage__cards-container flex flex-col gap-5">
			<UiCardsStackCard
				v-for="(item, index) in stackData"
				:key="index"
				:stackIcons="item.stackIcons"
				:stackTitle="item.stackTitle"
				:stackText="item.stackText"
			/>
		</div>
	</section>
</template>

<script setup lang="ts">
const stackData = [
	{
		stackIcons: [
			"skill-icons:html",
			"skill-icons:css",
			"skill-icons:javascript",
			"skill-icons:vuejs-light",
			"skill-icons:react-light",
			"skill-icons:nuxtjs-light",
			"skill-icons:typescript",
		],
		stackTitle: "Front-end Development",
		stackText:
			"Creating modern web experiences with clean code, responsive layouts, and performance-focused development.",
	},
	{
		stackIcons: [
			"skill-icons:golang",
			"cryptocurrency-color:gin",
			"skill-icons:expressjs-light",
			"skill-icons:nodejs-light",
		],
		stackTitle: "Back-end Development",
		stackText:
			"Developing scalable APIs, business logic, and system integrations to support reliable and efficient applications.",
	},
	{
		stackIcons: ["skill-icons:postgresql-light", "skill-icons:mysql-light"],
		stackTitle: "Database Management",
		stackText:
			"Building efficient database architectures that ensure performance, security, and data integrity.",
	},
	{
		stackIcons: [
			"skill-icons:figma-dark",
			"skill-icons:photoshop",
			"circum:penpot",
		],
		stackTitle: "UI/UX Design",
		stackText:
			"Transforming ideas into wireframes, prototypes, and interfaces that prioritize usability, accessibility, and engagement.",
	},
	{
		stackIcons: ["skill-icons:tailwindcss-light", "skill-icons:bootstrap"],
		stackTitle: "Styling & Design",
		stackText:
			"Creating modern, responsive layouts with attention to detail, consistency, and user-focused design principles.",
	},
	{
		stackIcons: ["skill-icons:git", "skill-icons:github-light"],
		stackTitle: "Version Control",
		stackText:
			"Managing codebases with modern version control workflows to ensure stability, teamwork, and continuous improvement.",
	},
];
</script>
