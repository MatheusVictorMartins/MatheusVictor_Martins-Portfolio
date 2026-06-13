import type { ISourceOptions, Container } from "@tsparticles/engine";
export const options: ISourceOptions = {
	fpsLimit: 60,
	fullScreen: { zIndex: -999, enable: false },
	background: { color: "#090d15" },
	particles: {
		number: {
			value: 50,
			density: {
				enable: true,
			},
		},
		color: {
			value: "#f5fef0",
		},
		shape: {
			type: ["circle", "polygon", "triangle"],
		},
		opacity: {
			value: 0.6,
		},
		size: {
			value: { min: 2, max: 5 },
		},
		links: {
			enable: false,
		},
		move: {
			enable: true,
			speed: 1,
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
				mode: "bubble",
			},
			onClick: {
				enable: true,
				mode: "push",
			},
		},
		modes: {
			bubble: {
				distance: 250,
				duration: 2,
				opacity: 0,
				speed: 3,
			},
		},
	},
};
export const particlesLoaded = (container?: Container) => {
	console.log("Container de partículas pronto", container?.id);
};
