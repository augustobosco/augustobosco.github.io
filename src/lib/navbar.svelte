<script>
	import { page } from '$app/state';
	import { idiomaDe, enIdioma } from '$lib/idioma';

	// ============================================================
	// BARRA SUPERIOR DEL SITIO
	// ============================================================
	// "selected" marca la pestaña activa: 'about', 'contact',
	// 'media' o 'artemis-voice'.
	let { selected } = $props();

	// ============================================================
	// TEXTOS DE LA BARRA
	// ============================================================
	// "en" es la versión en inglés y "es" la versión en español.
	// "otroIdioma" es el link chico de abajo a la derecha que lleva
	// a la misma página en el otro idioma.
	const textos = {
		en: {
			subtitle: 'MUSIC PRODUCER FOR VISUAL MEDIA',
			about: 'ABOUT',
			contact: 'CONTACT',
			media: 'MEDIA',
			artemis: 'ARTEMIS VOICE',
			otroIdioma: 'Español'
		},
		es: {
			subtitle: 'PRODUCTOR MUSICAL PARA MEDIOS VISUALES',
			about: 'SOBRE MÍ',
			contact: 'CONTACTO',
			media: 'OBRAS',
			artemis: 'ARTEMIS VOICE',
			otroIdioma: 'English'
		}
	};

	const idioma = $derived(idiomaDe(page.url.pathname));
	const otro = $derived(idioma === 'es' ? 'en' : 'es');
	const t = $derived(textos[idioma]);
</script>

<section class="navbar" class:es={idioma === 'es'}>

	<!-- ======================================================== -->
	<!-- NOMBRE                                                  -->
	<!-- ======================================================== -->

	<a href={enIdioma('/', idioma)} class="title english-title">
		AUGUSTO BOSCO
	</a>

	<!-- ======================================================== -->
	<!-- SUBTÍTULO                                               -->
	<!-- ======================================================== -->

	<h1 class="subtitle english-subtitle">
		{t.subtitle}
	</h1>

	<!-- ======================================================== -->
	<!-- PESTAÑAS                                                -->
	<!-- ======================================================== -->

	<div class="tabs english-tabs">
		<a
			href={enIdioma('/about/', idioma)}
			class="tab"
			class:active={selected === 'about'}
		>
			{t.about}
		</a>

		<a
			href={enIdioma('/contact/', idioma)}
			class="tab"
			class:active={selected === 'contact'}
		>
			{t.contact}
		</a>

		<a
			href={enIdioma('/media/', idioma)}
			class="tab"
			class:active={selected === 'media'}
		>
			{t.media}
		</a>

		<a
			href={enIdioma('/artemis-voice/', idioma)}
			class="tab tab-artemis"
			class:active={selected === 'artemis-voice'}
		>
			{t.artemis}
		</a>
	</div>

	<!-- ======================================================== -->
	<!-- IDIOMA: LA MISMA PÁGINA EN EL OTRO IDIOMA               -->
	<!-- ======================================================== -->

	<a
		href={enIdioma(page.url.pathname, otro)}
		class="idioma"
		hreflang={otro}
		lang={otro}
		data-sveltekit-reload
	>
		{t.otroIdioma}
	</a>
</section>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,100..900;1,100..900&display=swap');

	/* ======================================================== */
	/* ESTILOS GENERALES DEL NAVBAR                             */
	/* ======================================================== */

	.navbar {
		font-family: 'Raleway';
		top: 0;
		z-index: 100;
		background-color: rgb(35, 30, 67);
		color: white;
		padding-bottom: 0.25rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		position: relative;
	}

	/* ======================================================== */
	/* PESTAÑAS - BASE                                         */
	/* ======================================================== */

	.tabs {
		display: flex;
		flex-direction: row;
		justify-content: center;
		gap: 2em;
		padding-top: 0.15rem;
	}

	.tab {
		text-align: center;
		letter-spacing: 0.1em;
		color: grey;
		transition: color 0.25s;
		white-space: nowrap;
	}

	.tab:hover {
		cursor: pointer;
		color: white;
	}

	.active {
		color: white;
	}

	/* ======================================================== */
	/* AUGUSTO BOSCO - BASE                                    */
	/* ======================================================== */

	.title {
		transform: translateX(0.2rem);
		color: rgb(153, 135, 255);
		mix-blend-mode: lighten;
		text-align: center;
		margin-bottom: -0.3rem;
		white-space: nowrap;

		transition:
			letter-spacing 0.25s,
			color 0.25s;
	}

	.title:hover,
	.title:active {
		cursor: pointer;
		color: rgb(188, 180, 232);
	}

	/* ======================================================== */
	/* AUGUSTO BOSCO - INGLÉS - ESCRITORIO                    */
	/* ======================================================== */
	/*
		Tamaño y espaciado del nombre en computadora.
	*/

	.title.english-title {
		font-size: 2.2rem;
		letter-spacing: 0.15em;
		margin-top: 0.2rem;
		font-weight: 450;
	}

	.title.english-title:hover,
	.title.english-title:active {
		letter-spacing: 0.22em;
	}

	/* ======================================================== */
	/* SUBTÍTULO - BASE                                        */
	/* ======================================================== */

	.subtitle {
		color: rgb(132, 124, 179);
		mix-blend-mode: lighten;
		text-align: center;
		padding-top: 0rem;
		line-height: 1.2;

		/* IMPORTANTE:
		   Peso normal como estaba originalmente.
		   No usamos bold. */
		font-weight: 600;

		margin: 0;
		white-space: nowrap;
	}

	/* ======================================================== */
	/* SUBTÍTULO - INGLÉS - ESCRITORIO                        */
	/* ======================================================== */

	.subtitle.english-subtitle {
		font-size: 1.09rem;
		letter-spacing: 0.1em;
		margin-bottom: 0.0rem;
		letter-spacing: 0.15em;
		font-weight: 550;
	}

	/* ======================================================== */
	/* PESTAÑAS - INGLÉS - ESCRITORIO                         */
	/* ======================================================== */

	.tabs.english-tabs {
		gap: 2em;
		font-size: 1.10rem;
		padding-top: 0.4rem;
		gap: 3.9em;
		font-weight: 500;
	}

	/* ======================================================== */
	/* LINKS GENERALES                                         */
	/* ======================================================== */

	a {
		display: inline-flex;
		text-decoration: none;
	}

	/* ======================================================== */
	/* IDIOMA (abajo a la derecha, chico y gris)               */
	/* ======================================================== */

	.idioma {
		position: absolute;
		right: 1.4rem;
		bottom: 0.45rem;
		font-size: 0.8rem;
		letter-spacing: 0.06em;
		color: grey;
		transition: color 0.25s;
	}

	.idioma:hover {
		color: white;
	}

	/* ======================================================== */
	/* TELÉFONOS                                               */
	/* ======================================================== */

	@media (max-width: 768px) {

		.navbar {
			padding: 0.5rem 0 0.5rem 0;
		}

		.tabs {
			padding-top: 0.20rem;
			gap: 2rem;
		}

		/* ==================================================== */
		/* AUGUSTO BOSCO - INGLÉS - TELÉFONO                  */
		/* ==================================================== */

		.title.english-title {
			font-size: 2rem;
			letter-spacing: 0.1em;
		}

		.title.english-title:hover,
		.title.english-title:active {
			letter-spacing: 0.12em;
		}

		/* ==================================================== */
		/* SUBTÍTULO - INGLÉS - TELÉFONO     
			font-size: 0.8rem;
			transform: scaleY(1.1);
			letter-spacing: 0.1em;
			font-weight: 600;
			padding-top: 0.1rem;                 */
		/* ==================================================== */

		.subtitle.english-subtitle {
			font-size: 0.9rem;
			transform: scaleY(1.1);
			letter-spacing: 0.1em;
			font-weight: 600;
			padding-top: 0.1rem;
		}

		/* ==================================================== */
		/* ABOUT / CONTACT / MEDIA - INGLÉS - TELÉFONO        */
		/* ==================================================== */

		.tabs.english-tabs {
			gap: 2.15rem;
			padding-top: 0.3rem;
			font-size: 1.17rem;
			font-weight: 600;
			flex-wrap: nowrap;
		}

		/* ==================================================== */
		/* ARTEMIS VOICE - TELÉFONO                           */
		/* ==================================================== */
		/*
			En teléfono, ARTEMIS VOICE baja a su propia línea
			centrada: ABOUT / CONTACT / MEDIA quedan igual.
			row-gap = espacio entre las dos líneas de pestañas.
		*/

		.tabs.english-tabs {
			flex-wrap: wrap;
			row-gap: 0.55rem;
		}

		.tab-artemis {
			flex-basis: 100%;
			justify-content: center;
			font-size: 0.95rem;
			letter-spacing: 0.16em;
		}

		/* ==================================================== */
		/* ESPAÑOL - TELÉFONO                                 */
		/* ==================================================== */
		/*
			Los textos en español son más largos: el subtítulo y
			las pestañas se achican un poco para entrar en una línea.
		*/

		.es .subtitle.english-subtitle {
			font-size: 0.78rem;
			letter-spacing: 0.06em;
		}

		.es .tabs.english-tabs {
			column-gap: 1.5rem;
		}

		/* ==================================================== */
		/* IDIOMA - TELÉFONO                                  */
		/* ==================================================== */

		.idioma {
			right: 0.9rem;
			bottom: 0.6rem;
			font-size: 0.75rem;
		}
	}
</style>