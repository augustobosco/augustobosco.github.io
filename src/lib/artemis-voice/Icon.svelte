<!--
	ARTEMIS VOICE — ÍCONOS DE LAS CARACTERÍSTICAS (SVG de línea)
-->
<script lang="ts">
	let { name }: { name: string } = $props();
</script>

<svg
	class="icon"
	viewBox="0 0 32 32"
	fill="none"
	stroke="currentColor"
	stroke-width="1.5"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	focusable="false"
>
	{#if name === 'midi'}
		<!-- 5-pin DIN connector -->
		<circle cx="16" cy="16" r="12" />
		<path d="M13 27.5v-2.5h6v2.5" />
		<circle cx="9.5" cy="15" r="1.2" fill="currentColor" stroke="none" />
		<circle cx="22.5" cy="15" r="1.2" fill="currentColor" stroke="none" />
		<circle cx="11.5" cy="10" r="1.2" fill="currentColor" stroke="none" />
		<circle cx="20.5" cy="10" r="1.2" fill="currentColor" stroke="none" />
		<circle cx="16" cy="8.2" r="1.2" fill="currentColor" stroke="none" />
	{:else if name === 'drag'}
		<!-- Four voice bars dropped onto a track -->
		<path d="M6 7h9M6 10.5h12M6 14h7M6 17.5h10" />
		<path d="M22 6v12m0 0-3.5-3.5M22 18l3.5-3.5" />
		<rect x="4" y="21.5" width="24" height="6" rx="1.5" />
	{:else if name === 'license'}
		<!-- Key, no lock -->
		<circle cx="10.5" cy="16" r="5.5" />
		<circle cx="10.5" cy="16" r="1.6" />
		<path d="M16 16h12M24 16v4M20.5 16v3" />
	{:else if name === 'sync'}
		<!-- Transport in sync: play triangle in circular arrows -->
		<path d="M26 12.5A10.5 10.5 0 0 0 7.2 9.5M6 19.5a10.5 10.5 0 0 0 18.8 3" />
		<path d="M7 5v4.7h4.7M25 27v-4.7h-4.7" />
		<path d="M14 12.5v7l6-3.5z" />
	{:else if name === 'channels'}
		<!-- Four channel strips -->
		<path d="M7 5v22M13 5v22M19 5v22M25 5v22" opacity="0.35" />
		<rect x="5" y="9" width="4" height="4" rx="1" />
		<rect x="11" y="17" width="4" height="4" rx="1" />
		<rect x="17" y="12" width="4" height="4" rx="1" />
		<rect x="23" y="20" width="4" height="4" rx="1" />
	{:else if name === 'chip'}
		<!-- Processor -->
		<rect x="8" y="8" width="16" height="16" rx="2.5" />
		<rect x="12.5" y="12.5" width="7" height="7" rx="1" />
		<path
			d="M12 4v4M16 4v4M20 4v4M12 24v4M16 24v4M20 24v4M4 12h4M4 16h4M4 20h4M24 12h4M24 16h4M24 20h4"
		/>
	{/if}
</svg>

<style>
	.icon {
		width: 100%;
		height: 100%;
		display: block;
	}
</style>
