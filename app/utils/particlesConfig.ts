import type { ISourceOptions, Container } from "@tsparticles/engine";
export const options: ISourceOptions = {
	fpsLimit: 60,
	fullScreen: { zIndex: -999, enable: false },
	background: { color: "#090d15" },
	particles: {
		number: {
			value: 100,
			density: {
				enable: true,
			},
		},
		color: {
			value: "#f5fef0",
		},
		shape: {
			type: ["circle", "polygon"],
		},
		opacity: {
			value: 0.6,
		},
		size: {
			value: { min: 1, max: 2 },
		},
		links: {
			enable: true,
			distance: 200,
			color: "#ffffff",
			opacity: 0.4,
			width: 1,
		},
		move: {
			enable: true,
			speed: 3,
			direction: "none",
			random: true,
			straight: false,
			outModes: "out",
		},
	},
	interactivity: {
		events: {
			onHover: {
				enable: true,
				mode: "grab",
			},
			onClick: {
				enable: true,
				mode: "push",
			},
		},
		modes: {
			grab: {
				distance: 150,
				lineLinked: {
					opacity: 1,
				},
			},
		},
	},
};
export const particlesLoaded = (container?: Container) => {
	console.log("Container de partículas pronto", container?.id);
};
