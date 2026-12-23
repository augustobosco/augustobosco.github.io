<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.png';
	import { page } from '$app/state';
	import { enIdioma } from '$lib/idioma';

	let { children } = $props();

	// ============================================================
	// URL PRINCIPAL DEL SITIO
	// ============================================================
	// El título y la descripción de cada página están en la propia
	// página (arriba de todo, en "seo").

	const siteUrl = 'https://augustobosco.com';

	const canonicalUrl = $derived(`${siteUrl}${page.url.pathname}`);

	// La misma página en inglés y en español (para que Google sepa que son
	// dos versiones de la misma página y muestre la de cada idioma).
	const urlIngles = $derived(`${siteUrl}${enIdioma(page.url.pathname, 'en')}`);
	const urlEspanol = $derived(`${siteUrl}${enIdioma(page.url.pathname, 'es')}`);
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


	<!-- ======================================================== -->
	<!-- SEO: VERSIONES EN INGLÉS Y EN ESPAÑOL                    -->
	<!-- ======================================================== -->

	<link rel="alternate" hreflang="en" href={urlIngles} />
	<link rel="alternate" hreflang="es" href={urlEspanol} />
	<link rel="alternate" hreflang="x-default" href={urlIngles} />

</svelte:head>

{@render children?.()}