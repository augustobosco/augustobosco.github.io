<!--
	ARTEMIS VOICE — FIRMA VISUAL DEL HERO
	Cuatro líneas de conducción SATB reales (soprano, alto, tenor, bajo),
	con los colores de las voces del plugin, sobre columnas de acordes.
	Es decorativo: aria-hidden.
-->
<script lang="ts">
	import { CHORALE, VOICE_COLORS, smoothPath, type Point } from './voicing';

	const width = 1440;
	const height = 560;
	const left = 40;
	const step = (width - left * 2) / (CHORALE.length - 1);

	const low = 38;
	const high = 84;
	const y = (pitch: number) => 520 - ((pitch - low) / (high - low)) * 460;

	const columns = CHORALE.map((_, i) => left + i * step);

	const voices = VOICE_COLORS.map((color, v) => {
		const points: Point[] = CHORALE.map((chord, i) => ({ x: columns[i], y: y(chord[v]) }));
		return { color, points, d: smoothPath(points, 0.55) };
	});
</script>

<svg
	class="voice-lines"
	viewBox="0 0 {width} {height}"
	preserveAspectRatio="xMidYMid slice"
	aria-hidden="true"
	focusable="false"
>
	<defs>
		<filter id="av-voice-glow" x="-10%" y="-40%" width="120%" height="180%">
			<feGaussianBlur stdDeviation="7" />
		</filter>
		<linearGradient id="av-fade" x1="0" x2="1" y1="0" y2="0">
			<stop offset="0" stop-color="white" stop-opacity="0" />
			<stop offset="0.14" stop-color="white" stop-opacity="1" />
			<stop offset="0.86" stop-color="white" stop-opacity="1" />
			<stop offset="1" stop-color="white" stop-opacity="0" />
		</linearGradient>
		<mask id="av-edges">
			<rect {width} {height} fill="url(#av-fade)" />
		</mask>
	</defs>

	<g mask="url(#av-edges)">
		<!-- Chord columns: every voice moves on the same onsets -->
		{#each columns as x (x)}
			<line class="column" x1={x} x2={x} y1="30" y2={height - 20} />
		{/each}

		<!-- Glow under each line -->
		<g filter="url(#av-voice-glow)" opacity="0.55">
			{#each voices as voice (voice.color)}
				<path d={voice.d} stroke={voice.color} class="glow" />
			{/each}
		</g>

		{#each voices as voice, v (voice.color)}
			<path d={voice.d} stroke={voice.color} class="line" style="--delay: {v * 120}ms" />
			{#each voice.points as point (point.x)}
				<circle cx={point.x} cy={point.y} r="3.4" fill={voice.color} class="node" />
			{/each}
		{/each}
	</g>
</svg>

<style>
	.voice-lines {
		width: 100%;
		height: 100%;
		display: block;
	}

	.column {
		stroke: rgba(190, 215, 235, 0.07);
		stroke-width: 1;
	}

	.glow {
		fill: none;
		stroke-width: 6;
	}

	.line {
		fill: none;
		stroke-width: 1.6;
		stroke-linecap: round;
		opacity: 0.85;
		stroke-dasharray: 2400;
		stroke-dashoffset: 0;
		animation: draw 2.4s cubic-bezier(0.3, 0.1, 0.2, 1) both;
		animation-delay: var(--delay);
	}

	.node {
		opacity: 0.9;
	}

	@keyframes draw {
		from {
			stroke-dashoffset: 2400;
		}
		to {
			stroke-dashoffset: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.line {
			animation: none;
		}
	}
</style>
