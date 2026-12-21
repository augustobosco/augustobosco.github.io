<!--
	ARTEMIS VOICE — DIBUJO DE RESPALDO DE LA INTERFAZ
	Solo aparece si una captura de static/artemis-voice/ no se encuentra,
	para que la página nunca muestre una imagen rota.
	'edit' = piano roll; 'arrange' = una pista por voz.
-->
<script lang="ts">
	import { CHORALE, VOICE_COLORS } from './voicing';

	let {
		variant = 'edit',
		width = 1600,
		height = 900
	}: { variant?: 'edit' | 'arrange'; width?: number; height?: number } = $props();

	const header = 70;
	const toolbar = 56;
	const chordLane = 64;
	const top = header + toolbar + chordLane * 2 + 20;
	const panel = 200;
	const keys = 56;

	const gridLeft = $derived(panel + keys);
	const gridRight = $derived(width - 24);
	const bottom = $derived(height - 56);
	const step = $derived((gridRight - gridLeft) / CHORALE.length);

	const low = 40;
	const high = 82;
	const rows = $derived(Array.from({ length: high - low + 1 }, (_, i) => high - i));
	const rowHeight = $derived((bottom - top) / rows.length);
	const isBlack = (pitch: number) => [1, 3, 6, 8, 10].includes(pitch % 12);

	const pitchY = (pitch: number) => top + (high - pitch) * rowHeight;

	const trackHeight = $derived((bottom - top) / 4);
	const trackY = (voice: number, pitch: number) => {
		const ranges = [
			[60, 81],
			[53, 74],
			[46, 69],
			[38, 62]
		];
		const [lo, hi] = ranges[voice];
		const inner = trackHeight - 28;
		return top + voice * trackHeight + 14 + (1 - (pitch - lo) / (hi - lo)) * inner;
	};
</script>

<svg
	viewBox="0 0 {width} {height}"
	class="sketch"
	role="presentation"
	aria-hidden="true"
	focusable="false"
>
	<rect {width} {height} fill="#0e131d" />

	<!-- Header and toolbar -->
	<rect {width} height={header} fill="#121927" />
	<circle cx="44" cy={header / 2} r="18" fill="none" stroke="#9fb3c8" stroke-width="2" />
	<rect x="76" y="22" width="150" height="14" rx="3" fill="#dbe3ee" opacity="0.9" />
	<rect x="76" y="42" width="190" height="8" rx="3" fill="#8796ac" opacity="0.7" />
	{#each [0, 1, 2, 3, 4, 5] as i (i)}
		<rect x={24 + i * 128} y={header + 12} width="112" height="32" rx="6" fill="#1b2434" />
	{/each}
	<rect
		x={width - 260}
		y={header + 12}
		width="236"
		height="32"
		rx="6"
		fill="#16313a"
		stroke="#5fd3e6"
		stroke-opacity="0.6"
	/>

	<!-- Chord lanes -->
	{#each CHORALE as _, i (i)}
		<rect
			x={gridLeft + i * step + 3}
			y={header + toolbar + chordLane + 8}
			width={step - 6}
			height={chordLane - 14}
			rx="6"
			fill="#1a2232"
			stroke="#2c374b"
		/>
		<rect
			x={gridLeft + i * step + 14}
			y={header + toolbar + chordLane + 24}
			width={Math.min(36, step - 28)}
			height="16"
			rx="3"
			fill="#dbe3ee"
			opacity="0.85"
		/>
		<rect
			x={gridLeft + i * step + 10}
			y={header + toolbar + 22}
			width={Math.min(24, step - 20)}
			height="12"
			rx="3"
			fill="#8796ac"
			opacity="0.6"
		/>
	{/each}

	<!-- Voice panel -->
	{#each VOICE_COLORS as color, v (color)}
		<rect
			x="18"
			y={top + 10 + v * 52}
			width={panel - 36}
			height="40"
			rx="8"
			fill="#151c29"
			stroke="#232d3f"
		/>
		<rect x="30" y={top + 20 + v * 52} width="4" height="20" rx="2" fill={color} />
		<rect x="46" y={top + 25 + v * 52} width="70" height="10" rx="3" fill="#c9d3df" opacity="0.8" />
	{/each}

	{#if variant === 'arrange'}
		{#each VOICE_COLORS as color, v (color)}
			<rect
				x={gridLeft}
				y={top + v * trackHeight}
				width={gridRight - gridLeft}
				height={trackHeight - 2}
				fill={v % 2 ? '#141c2a' : '#18202f'}
			/>
			<rect
				x={gridLeft - 6}
				y={top + v * trackHeight + 8}
				width="3"
				height={trackHeight - 18}
				fill={color}
				opacity="0.8"
			/>
			{#each CHORALE as chord, i (i)}
				<rect
					x={gridLeft + i * step + 2}
					y={trackY(v, chord[v]) - 7}
					width={step - 4}
					height="14"
					rx="4"
					fill={color}
				/>
			{/each}
		{/each}
	{:else}
		<!-- Keyboard and rows -->
		{#each rows as pitch (pitch)}
			<rect
				x={gridLeft}
				y={pitchY(pitch)}
				width={gridRight - gridLeft}
				height={rowHeight}
				fill={isBlack(pitch) ? '#141b28' : '#1d2536'}
			/>
			<rect
				x={panel}
				y={pitchY(pitch)}
				width={keys}
				height={rowHeight}
				fill={isBlack(pitch) ? '#0d1016' : '#e6ebf2'}
			/>
		{/each}
		{#each CHORALE as _, i (i)}
			<line
				x1={gridLeft + i * step}
				x2={gridLeft + i * step}
				y1={top}
				y2={bottom}
				stroke="#46546f"
				stroke-opacity={i % 4 === 0 ? 0.9 : 0.35}
			/>
		{/each}
		{#each VOICE_COLORS as color, v (color)}
			{#each CHORALE as chord, i (i)}
				<rect
					x={gridLeft + i * step + 2}
					y={pitchY(chord[v]) + 1}
					width={step - 4}
					height={Math.max(4, rowHeight - 2)}
					rx="3"
					fill={color}
				/>
			{/each}
		{/each}
	{/if}

	<!-- Footer -->
	<rect y={height - 48} {width} height="48" fill="#121927" />
	<circle cx="34" cy={height - 24} r="5" fill="#ff4d5a" />
	<rect x="48" y={height - 29} width="110" height="10" rx="3" fill="#c9d3df" opacity="0.7" />
	<rect
		x={width - 230}
		y={height - 40}
		width="206"
		height="32"
		rx="6"
		fill="#1b2434"
		stroke="#2c374b"
	/>
</svg>

<style>
	.sketch {
		display: block;
		width: 100%;
		height: auto;
	}
</style>
