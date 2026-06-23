// app/utils/particlesInit.ts
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";

export async function registerParticles(engine: Engine) {
	await loadSlim(engine);
}
