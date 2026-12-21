<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.png';
	import { page } from '$app/state';

	let { children } = $props();

	// ============================================================
	// URL PRINCIPAL DEL SITIO
	// ============================================================
	// El título y la descripción de cada página están en la propia
	// página (arriba de todo, en "seo").

	const siteUrl = 'https://augustobosco.com';

	const canonicalUrl = $derived(`${siteUrl}${page.url.pathname}`);
</script>

<svelte:head>

	<!-- ======================================================== -->
	<!-- FAVICON                                                  -->
	<!-- ======================================================== -->

	<link rel="icon" href={favicon} />


	<!-- ======================================================== -->
	<!-- SEO: PÁGINA CANÓNICA                                    -->
	<!-- ======================================================== -->

	<link
		rel="canonical"
		href={canonicalUrl}
	/>

</svelte:head>

{@render children?.()}