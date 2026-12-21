<!--
	ARTEMIS VOICE — MARCO DE ESTUDIO PARA LAS CAPTURAS
	Bisel sutil, sombra profunda, luz ambiental del color de la voz
	y etiquetas flotantes. Si la captura no existe, muestra un dibujo
	vectorial de la interfaz en su lugar (nunca una imagen rota).
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import InterfaceSketch from './InterfaceSketch.svelte';

	type Badge = { text: string; color: string };

	let {
		src,
		alt,
		width,
		height,
		glow = '#5fd3e6',
		badges = [],
		eager = false,
		sketch = 'edit'
	}: {
		src: string;
		alt: string;
		width: number;
		height: number;
		glow?: string;
		badges?: Badge[];
		eager?: boolean;
		sketch?: 'edit' | 'arrange';
	} = $props();

	let image: HTMLImageElement | undefined = $state();
	let failed = $state(false);

	onMount(() => {
		// The image may have failed before the page became interactive
		if (image && image.complete && image.naturalWidth === 0) failed = true;
	});
</script>

<figure class="frame" style="--glow: {glow}">
	<div class="ambient" aria-hidden="true"></div>

	<div class="bezel">
		<div class="screen" style="aspect-ratio: {width} / {height}">
			{#if failed}
				<div class="fallback" role="img" aria-label={alt}>
					<InterfaceSketch variant={sketch} />
				</div>
			{:else}
				<img
					bind:this={image}
					{src}
					{alt}
					{width}
					{height}
					loading={eager ? 'eager' : 'lazy'}
					decoding="async"
					fetchpriority={eager ? 'high' : 'auto'}
					onerror={() => (failed = true)}
				/>
			{/if}
		</div>
	</div>

	{#each badges as badge, i (badge.text)}
		<figcaption class="badge badge-{i}" style="--dot: {badge.color}">
			<span class="dot" aria-hidden="true"></span>
			{badge.text}
		</figcaption>
	{/each}
</figure>

<style>
	.frame {
		position: relative;
		margin: 0;
		isolation: isolate;
	}

	/* Ambient light behind the screen, in the voice color */
	.ambient {
		position: absolute;
		inset: 8% 6% -4% 6%;
		z-index: -1;
		background:
			radial-gradient(
				60% 55% at 50% 45%,
				color-mix(in srgb, var(--glow) 34%, transparent),
				transparent 70%
			),
			radial-gradient(40% 40% at 70% 80%, rgba(200, 215, 235, 0.12), transparent 70%);
		filter: blur(40px);
		opacity: 0.85;
	}

	/* Subtle bevel: a lit top edge fading into a dark lower edge */
	.bezel {
		padding: 7px;
		border-radius: 14px;
		background: linear-gradient(170deg, #3a4656 0%, #1a212c 18%, #0d1219 60%, #161d27 100%);
		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.16),
			inset 0 -1px 0 rgba(0, 0, 0, 0.6),
			0 2px 0 rgba(0, 0, 0, 0.5),
			0 40px 80px -30px rgba(0, 0, 0, 0.95),
			0 70px 140px -60px color-mix(in srgb, var(--glow) 40%, transparent);
	}

	.screen {
		position: relative;
		overflow: hidden;
		border-radius: 8px;
		background: #0e131d;
		box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.8);
	}

	.screen img,
	.fallback {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top left;
	}

	/* Floating badges */
	.badge {
		position: absolute;
		display: inline-flex;
		align-items: center;
		gap: 0.55em;
		padding: 0.55em 0.9em;
		border-radius: 8px;
		font-size: 0.82rem;
		font-weight: 600;
		letter-spacing: 0.01em;
		color: #e9eef4;
		white-space: nowrap;
		background: rgba(12, 17, 25, 0.78);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		border: 1px solid rgba(160, 190, 215, 0.18);
		box-shadow: 0 14px 30px -12px rgba(0, 0, 0, 0.9);
	}

	.dot {
		width: 0.55em;
		height: 0.55em;
		border-radius: 50%;
		background: var(--dot);
		box-shadow: 0 0 10px var(--dot);
	}

	.badge-0 {
		top: 9%;
		left: -1.4rem;
	}

	.badge-1 {
		bottom: 10%;
		right: -1.4rem;
	}

	@media (max-width: 900px) {
		.badge {
			font-size: 0.72rem;
		}

		.badge-0 {
			left: 0.6rem;
			top: -1rem;
		}

		.badge-1 {
			right: 0.6rem;
			bottom: -1rem;
		}
	}
</style>
