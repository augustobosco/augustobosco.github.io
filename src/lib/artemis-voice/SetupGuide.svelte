<!--
	ARTEMIS VOICE — GUÍA DE INSTALACIÓN Y CONFIGURACIÓN
	Un reproductor propio (sin YouTube ni embeds) con tres pestañas.
	- Los videos están en static/artemis-voice/setup/ y NO se descargan
	  hasta que alguien aprieta Play (preload="none" + póster liviano).
	- Al cambiar de pestaña, el video anterior se pausa y se descarta.
	- Los pasos de cada video (texto y segundo de inicio) llegan desde la
	  página: sirven para la lista de abajo, las marcas de la barra y el
	  texto que acompaña al video mientras se reproduce.
-->
<script lang="ts">
	import { onMount } from 'svelte';

	type Step = { t: number; text: string };
	type Guide = {
		id: string;
		label: string;
		shortLabel: string;
		title: string;
		color: string;
		src: string;
		poster: string;
		duration: number;
		steps: Step[];
		note?: string;
	};
	type Labels = {
		tablist: string;
		play: string;
		pause: string;
		replay: string;
		loading: string;
		fullscreen: string;
		exitFullscreen: string;
		seek: string;
		steps: string;
	};

	type FullscreenDocument = Document & {
		webkitFullscreenElement?: Element | null;
		webkitExitFullscreen?: () => void;
	};
	type FullscreenElement = HTMLElement & { webkitRequestFullscreen?: () => void };
	type PhoneVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

	let { guides, labels }: { guides: Guide[]; labels: Labels } = $props();

	let active = $state(0);
	const guide = $derived(guides[active]);

	let player: HTMLDivElement | undefined = $state();
	let video: HTMLVideoElement | undefined = $state();
	let rail: HTMLDivElement | undefined = $state();
	const tabs: HTMLButtonElement[] = [];

	let started = $state(false); // the first frame is on screen, the poster can go
	let paused = $state(true);
	let ended = $state(false);
	let loading = $state(false);
	let scrubbing = $state(false);
	let full = $state(false);
	let current = $state(0);
	let mediaDuration = $state(0);

	let pendingSeek: number | null = null;
	let resumeAfterScrub = false;
	let frame = 0;

	const total = $derived(mediaDuration > 0 ? mediaDuration : guide.duration);
	const progress = $derived(total > 0 ? Math.min(1, Math.max(0, current / total)) : 0);
	const stepIndex = $derived.by(() => {
		let index = 0;
		for (let i = 0; i < guide.steps.length; i++) {
			if (current + 0.05 >= guide.steps[i].t) index = i;
		}
		return index;
	});

	function clock(seconds: number) {
		const s = Math.max(0, Math.floor(seconds));
		return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
	}

	// While playing, the bar and the step follow the video smoothly
	function follow() {
		if (video && !scrubbing) current = video.currentTime;
		frame = requestAnimationFrame(follow);
	}

	function stopFollowing() {
		cancelAnimationFrame(frame);
		frame = 0;
	}

	// ---------------------------------------------------------------- video events

	function onPlay() {
		paused = false;
		ended = false;
		if (!started) loading = true;
	}

	function onPlaying() {
		started = true;
		loading = false;
		stopFollowing();
		frame = requestAnimationFrame(follow);
	}

	function onPause() {
		paused = true;
		stopFollowing();
		if (video && !scrubbing) current = video.currentTime;
	}

	function onEnded() {
		ended = true;
		paused = true;
		stopFollowing();
		current = total;
	}

	function onMetadata() {
		if (!video) return;
		if (Number.isFinite(video.duration) && video.duration > 0) mediaDuration = video.duration;
		if (pendingSeek !== null && Math.abs(video.currentTime - pendingSeek) > 0.25) {
			video.currentTime = pendingSeek;
		}
		pendingSeek = null;
	}

	function onSeeked() {
		if (video && !scrubbing) current = video.currentTime;
	}

	// ---------------------------------------------------------------- controls

	function play() {
		if (!video) return;
		if (!started) loading = true;
		video.play().catch(() => {
			loading = false;
			paused = true;
		});
	}

	function toggle() {
		if (!video) return;
		if (video.paused || video.ended) play();
		else video.pause();
	}

	function seekTo(seconds: number) {
		const target = Math.min(Math.max(seconds, 0), Math.max(0, total - 0.05));
		current = target;
		ended = false;
		if (!video) return;
		// Before the video has loaded, the browser keeps this as its starting point
		if (video.readyState === 0) pendingSeek = target;
		video.currentTime = target;
	}

	function jumpTo(index: number) {
		seekTo(guide.steps[index].t + 0.02);
		if (video?.paused) play();
	}

	function fractionAt(event: PointerEvent) {
		if (!rail) return 0;
		const box = rail.getBoundingClientRect();
		if (box.width <= 0) return 0;
		return Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
	}

	function scrubStart(event: PointerEvent) {
		if (!video || (event.pointerType === 'mouse' && event.button !== 0)) return;
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
		scrubbing = true;
		resumeAfterScrub = !video.paused || !started;
		if (!video.paused) video.pause();
		seekTo(fractionAt(event) * total);
	}

	function scrubMove(event: PointerEvent) {
		if (scrubbing) seekTo(fractionAt(event) * total);
	}

	function scrubEnd(event: PointerEvent) {
		if (!scrubbing) return;
		scrubbing = false;
		const target = event.currentTarget as HTMLElement;
		if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
		if (resumeAfterScrub) play();
	}

	function scrubKey(event: KeyboardEvent) {
		const jumps: Record<string, number> = {
			ArrowLeft: -5,
			ArrowDown: -5,
			ArrowRight: 5,
			ArrowUp: 5,
			PageDown: -10,
			PageUp: 10
		};
		if (event.key in jumps) seekTo(current + jumps[event.key]);
		else if (event.key === 'Home') seekTo(0);
		else if (event.key === 'End') seekTo(total);
		else if (event.key === ' ' || event.key === 'Enter') toggle();
		else return;
		event.preventDefault();
	}

	function toggleFullscreen() {
		const doc = document as FullscreenDocument;
		if (doc.fullscreenElement || doc.webkitFullscreenElement) {
			if (doc.exitFullscreen) doc.exitFullscreen().catch(() => {});
			else doc.webkitExitFullscreen?.();
			return;
		}

		const box = player as FullscreenElement | undefined;
		if (box?.requestFullscreen) {
			box.requestFullscreen().catch(() => {});
		} else if (box?.webkitRequestFullscreen) {
			box.webkitRequestFullscreen();
		} else {
			// iPhone: only the video itself can go full screen, with the system controls
			const phone = video as PhoneVideo | undefined;
			if (phone?.webkitEnterFullscreen) {
				if (phone.paused) play();
				try {
					phone.webkitEnterFullscreen();
				} catch {
					// Not ready yet: it keeps playing on the page
				}
			}
		}
	}

	// ---------------------------------------------------------------- tabs

	function select(index: number) {
		if (index === active) return;
		video?.pause();
		stopFollowing();
		active = index;
		started = false;
		paused = true;
		ended = false;
		loading = false;
		scrubbing = false;
		current = 0;
		mediaDuration = 0;
		pendingSeek = null;
	}

	function tabKey(event: KeyboardEvent, index: number) {
		const last = guides.length - 1;
		let next = -1;
		if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
		else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
		else if (event.key === 'Home') next = 0;
		else if (event.key === 'End') next = last;
		if (next < 0) return;
		event.preventDefault();
		select(next);
		tabs[next]?.focus();
	}

	onMount(() => {
		const doc = document as FullscreenDocument;
		const update = () => {
			const element = doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
			full = player !== undefined && element === player;
		};
		document.addEventListener('fullscreenchange', update);
		document.addEventListener('webkitfullscreenchange', update);
		return () => {
			document.removeEventListener('fullscreenchange', update);
			document.removeEventListener('webkitfullscreenchange', update);
			stopFollowing();
		};
	});
</script>

<div class="guide" style="--accent: {guide.color}">
	<div class="tabs" role="tablist" aria-label={labels.tablist}>
		{#each guides as item, i (item.id)}
			<button
				bind:this={tabs[i]}
				type="button"
				role="tab"
				class="tab"
				id="setup-tab-{item.id}"
				aria-selected={i === active}
				aria-controls="setup-panel"
				tabindex={i === active ? 0 : -1}
				style="--tab: {item.color}"
				onclick={() => select(i)}
				onkeydown={(event) => tabKey(event, i)}
			>
				<span class="swatch" aria-hidden="true"></span>
				<span class="long">{item.label}</span>
				<span class="short">{item.shortLabel}</span>
			</button>
		{/each}
	</div>

	<div id="setup-panel" role="tabpanel" aria-labelledby="setup-tab-{guide.id}">
		<div class="player" class:full bind:this={player}>
			<!-- A click on the picture plays or pauses; the buttons below do the same from the keyboard -->
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
			<div class="screen" onclick={toggle} ondblclick={toggleFullscreen}>
				{#key guide.id}
					<video
						bind:this={video}
						src={guide.src}
						preload="none"
						playsinline
						muted
						aria-label={guide.title}
						onplay={onPlay}
						onplaying={onPlaying}
						onpause={onPause}
						onended={onEnded}
						onwaiting={() => (loading = true)}
						oncanplay={() => {
							if (started) loading = false;
						}}
						onloadedmetadata={onMetadata}
						ondurationchange={onMetadata}
						onseeked={onSeeked}
						onerror={() => (loading = false)}
					></video>
				{/key}

				{#if !started}
					<img
						class="poster"
						src={guide.poster}
						alt=""
						width="1280"
						height="720"
						loading="lazy"
						decoding="async"
					/>
				{/if}

				{#if !started || ended}
					<button
						class="big"
						type="button"
						aria-label={loading ? labels.loading : ended ? labels.replay : labels.play}
						aria-busy={loading}
						onclick={(event) => {
							event.stopPropagation();
							if (!loading) play();
						}}
					>
						<svg viewBox="0 0 64 64" aria-hidden="true">
							<circle class="disc" cx="32" cy="32" r="31" />
							{#if loading}
								<circle class="spinner" cx="32" cy="32" r="19" />
							{:else}
								<path class="glyph" d="M26 20v24l19-12z" />
							{/if}
						</svg>
					</button>
				{:else if loading}
					<span class="buffering" aria-hidden="true">
						<svg viewBox="0 0 64 64"><circle class="spinner" cx="32" cy="32" r="19" /></svg>
					</span>
				{/if}
			</div>

			<div class="bar">
				<div
					class="track"
					class:scrubbing
					role="slider"
					tabindex="0"
					aria-label={labels.seek}
					aria-valuemin={0}
					aria-valuemax={Math.round(total)}
					aria-valuenow={Math.round(current)}
					aria-valuetext="{clock(current)} / {clock(total)}"
					style="--p: {progress}"
					onpointerdown={scrubStart}
					onpointermove={scrubMove}
					onpointerup={scrubEnd}
					onpointercancel={scrubEnd}
					onkeydown={scrubKey}
				>
					<div class="rail" bind:this={rail}>
						<span class="fill"></span>
						{#each guide.steps as step, i (step.t)}
							{#if i > 0}
								<span class="tick" style="left: {(step.t / total) * 100}%"></span>
							{/if}
						{/each}
					</div>
					<span class="thumb" aria-hidden="true"></span>
				</div>

				<div class="controls">
					<button
						class="control"
						type="button"
						onclick={toggle}
						aria-label={paused ? labels.play : labels.pause}
					>
						{#if paused}
							<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg>
						{:else}
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.4z" />
							</svg>
						{/if}
					</button>

					<p class="now" aria-live="polite">
						<span class="number">{stepIndex + 1}</span>
						<span class="text">{guide.steps[stepIndex].text}</span>
					</p>

					<span class="time">{clock(current)} / {clock(total)}</span>

					<button
						class="control"
						type="button"
						onclick={toggleFullscreen}
						aria-label={full ? labels.exitFullscreen : labels.fullscreen}
					>
						<svg class="outline" viewBox="0 0 24 24" aria-hidden="true">
							{#if full}
								<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
							{:else}
								<path d="M4 9V4h5M15 4h5v5M4 15v5h5M20 15v5h-5" />
							{/if}
						</svg>
					</button>
				</div>
			</div>
		</div>

		<ol class="steps" aria-label={labels.steps}>
			{#each guide.steps as step, i (step.t)}
				<li>
					<button
						type="button"
						class="step"
						class:current={i === stepIndex}
						aria-current={i === stepIndex ? 'step' : undefined}
						onclick={() => jumpTo(i)}
					>
						<span class="number">{i + 1}</span>
						<span class="text">{step.text}</span>
						<span class="at">{clock(step.t)}</span>
					</button>
				</li>
			{/each}
		</ol>

		{#if guide.note}
			<p class="note">{guide.note}</p>
		{/if}
	</div>
</div>

<style>
	.guide {
		max-width: 64rem;
		margin: 0 auto;
	}

	/* ======================================================== */
	/* PESTAÑAS                                                 */
	/* ======================================================== */

	.tabs {
		display: flex;
		justify-content: center;
		gap: 0.25rem;
		margin-bottom: 1.75rem;
		border-bottom: 1px solid var(--hairline);
	}

	.tab {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.9rem 1.15rem;
		border: 0;
		background: none;
		color: var(--silver);
		font: inherit;
		font-size: 0.95rem;
		font-weight: 600;
		cursor: pointer;
		transition: color 0.2s;
	}

	.tab:hover,
	.tab[aria-selected='true'] {
		color: var(--moonlight);
	}

	.tab[aria-selected='true']::after {
		content: '';
		position: absolute;
		left: 0.9rem;
		right: 0.9rem;
		bottom: -1px;
		height: 2px;
		border-radius: 2px;
		background: var(--tab);
		box-shadow: 0 0 10px var(--tab);
	}

	.swatch {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
		border: 1.5px solid var(--tab);
		transition: background 0.2s;
	}

	.tab[aria-selected='true'] .swatch {
		background: var(--tab);
		box-shadow: 0 0 8px var(--tab);
	}

	.short {
		display: none;
	}

	/* ======================================================== */
	/* REPRODUCTOR                                              */
	/* ======================================================== */

	.player {
		position: relative;
		overflow: hidden;
		border-radius: 14px;
		background: #070a10;
		border: 1px solid var(--hairline);
		box-shadow:
			0 40px 90px -40px rgba(0, 0, 0, 0.95),
			0 70px 140px -70px color-mix(in srgb, var(--accent) 35%, transparent);
	}

	.screen {
		position: relative;
		aspect-ratio: 16 / 9;
		background: #070a10;
		cursor: pointer;
	}

	.screen video,
	.poster {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
		max-width: none;
		object-fit: contain;
	}

	/* Big play button over the poster */
	.big {
		position: absolute;
		inset: 0;
		margin: auto;
		width: clamp(3.75rem, 8vw, 5.25rem);
		height: clamp(3.75rem, 8vw, 5.25rem);
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: none;
		cursor: pointer;
		transition: transform 0.2s;
	}

	.big:hover {
		transform: scale(1.06);
	}

	.big:focus-visible {
		border-radius: 50%;
		outline-offset: 4px;
	}

	.big svg,
	.buffering svg {
		display: block;
		width: 100%;
		height: 100%;
		filter: drop-shadow(0 0 24px color-mix(in srgb, var(--accent) 55%, transparent));
	}

	.disc {
		fill: rgba(8, 14, 20, 0.62);
		stroke: color-mix(in srgb, var(--accent) 70%, white);
		stroke-width: 1.5;
	}

	.glyph {
		fill: #f2fbff;
	}

	.spinner {
		fill: none;
		stroke: var(--accent);
		stroke-width: 3;
		stroke-linecap: round;
		stroke-dasharray: 34 86;
		transform-origin: 32px 32px;
		animation: spin 0.9s linear infinite;
	}

	.buffering {
		position: absolute;
		inset: 0;
		margin: auto;
		width: 3.5rem;
		height: 3.5rem;
		pointer-events: none;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	/* Control bar under the picture */
	.bar {
		padding: 0.35rem 0.85rem 0.6rem;
		background: linear-gradient(180deg, #0b1018, #080c12);
		border-top: 1px solid var(--hairline);
	}

	.track {
		position: relative;
		display: flex;
		align-items: center;
		height: 1.4rem;
		border-radius: 4px;
		cursor: pointer;
		touch-action: pan-y;
	}

	.track:focus-visible {
		outline: 2px solid var(--glacier);
		outline-offset: 2px;
	}

	.rail {
		position: relative;
		width: 100%;
		height: 3px;
		border-radius: 3px;
		background: rgba(170, 195, 220, 0.18);
		transition: height 0.15s;
	}

	.track:hover .rail,
	.track:focus-visible .rail,
	.track.scrubbing .rail {
		height: 5px;
	}

	.fill {
		position: absolute;
		top: 0;
		bottom: 0;
		left: 0;
		width: calc(var(--p) * 100%);
		border-radius: inherit;
		background: var(--accent);
		box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 60%, transparent);
	}

	/* A small gap in the bar where each step starts */
	.tick {
		position: absolute;
		top: -2px;
		bottom: -2px;
		width: 2px;
		margin-left: -1px;
		background: #0a0e15;
	}

	.thumb {
		position: absolute;
		top: 50%;
		left: calc(var(--p) * 100%);
		width: 0.8rem;
		height: 0.8rem;
		border-radius: 50%;
		background: var(--moonlight);
		box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 35%, transparent);
		transform: translate(-50%, -50%) scale(0);
		transition: transform 0.15s;
		pointer-events: none;
	}

	.track:hover .thumb,
	.track:focus-visible .thumb,
	.track.scrubbing .thumb {
		transform: translate(-50%, -50%) scale(1);
	}

	.controls {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		margin-top: 0.1rem;
	}

	.control {
		flex: none;
		display: grid;
		place-items: center;
		width: 2.3rem;
		height: 2.3rem;
		padding: 0;
		border: 0;
		border-radius: 8px;
		background: none;
		color: var(--moonlight);
		cursor: pointer;
		transition: background 0.15s;
	}

	.control:hover {
		background: rgba(255, 255, 255, 0.07);
	}

	.control svg {
		width: 1.3rem;
		height: 1.3rem;
		fill: currentColor;
	}

	.control svg.outline {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	/* The step that is playing right now */
	.now {
		flex: 1;
		min-width: 0;
		display: flex;
		align-items: center;
		gap: 0.6rem;
		margin: 0;
		font-size: 0.92rem;
		color: #c3cdd9;
	}

	.now .text {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.number {
		flex: none;
		display: inline-grid;
		place-items: center;
		width: 1.45rem;
		height: 1.45rem;
		border-radius: 50%;
		font-size: 0.75rem;
		font-weight: 700;
		line-height: 1;
		font-variant-numeric: tabular-nums;
		color: #05070b;
		background: var(--accent);
	}

	.time {
		flex: none;
		font-size: 0.85rem;
		font-variant-numeric: tabular-nums;
		color: var(--silver);
	}

	/* Full screen: the picture takes all the room above the bar */
	.player.full {
		display: flex;
		flex-direction: column;
		border: 0;
		border-radius: 0;
		background: #000;
	}

	.player.full .screen {
		flex: 1 1 auto;
		min-height: 0;
		aspect-ratio: auto;
		background: #000;
	}

	/* ======================================================== */
	/* PASOS                                                    */
	/* ======================================================== */

	.steps {
		list-style: none;
		margin: 1.6rem 0 0;
		padding: 0;
		columns: 2;
		column-gap: 2.5rem;
	}

	.steps li {
		break-inside: avoid;
	}

	.step {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: start;
		gap: 0.8rem;
		width: 100%;
		padding: 0.6rem 0.7rem;
		border: 0;
		border-radius: 8px;
		background: none;
		color: var(--silver);
		font: inherit;
		font-size: 0.95rem;
		line-height: 1.45;
		text-align: left;
		cursor: pointer;
		transition:
			background 0.15s,
			color 0.15s;
	}

	.step:hover {
		color: var(--moonlight);
		background: rgba(255, 255, 255, 0.035);
	}

	.step .number {
		margin-top: 0.05rem;
		color: var(--accent);
		background: none;
		box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--accent) 70%, transparent);
	}

	.step.current {
		color: var(--moonlight);
		background: color-mix(in srgb, var(--accent) 9%, transparent);
	}

	.step.current .number {
		color: #05070b;
		background: var(--accent);
		box-shadow: none;
	}

	.at {
		padding-top: 0.15rem;
		font-size: 0.8rem;
		font-variant-numeric: tabular-nums;
		color: #6f7d8f;
	}

	.note {
		max-width: 48rem;
		margin: 1.4rem 0 0;
		padding: 0.15rem 0 0.15rem 1rem;
		border-left: 2px solid color-mix(in srgb, var(--accent) 60%, transparent);
		color: #8fa0b4;
		font-size: 0.92rem;
	}

	/* ======================================================== */
	/* PANTALLAS CHICAS                                         */
	/* ======================================================== */

	@media (max-width: 700px) {
		.steps {
			columns: 1;
		}
	}

	@media (max-width: 640px) {
		.tabs {
			display: grid;
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 0;
		}

		.tab {
			justify-content: center;
			padding: 0.75rem 0.35rem;
			font-size: 0.86rem;
			line-height: 1.25;
			text-align: center;
		}

		.tab[aria-selected='true']::after {
			left: 0.5rem;
			right: 0.5rem;
		}

		.swatch,
		.long {
			display: none;
		}

		.short {
			display: inline;
		}

		.bar {
			padding: 0.25rem 0.55rem 0.45rem;
		}

		.controls {
			gap: 0.4rem;
		}

		.now {
			font-size: 0.85rem;
		}

		.time {
			font-size: 0.78rem;
		}

		.step {
			padding: 0.55rem 0.4rem;
			font-size: 0.92rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.tab,
		.swatch,
		.big,
		.rail,
		.thumb,
		.control,
		.step {
			transition: none;
		}

		.spinner {
			animation: none;
			stroke-dasharray: 60 60;
		}
	}
</style>
