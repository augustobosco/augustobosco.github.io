<script lang="ts">
	import Navbar from '$lib/navbar.svelte';
	import { page } from '$app/state';
	import { idiomaDe } from '$lib/idioma';

	import SoundWave from '$lib/assets/sound-wave-svgrepo-com.svg';
	import MusicFile from '$lib/assets/music-file-paper-svgrepo-com.svg';
	import Film from '$lib/assets/film-svgrepo-com.svg';

	import img1 from '$lib/assets/about/1.png';
	import img2 from '$lib/assets/about/2.png';
	import img3 from '$lib/assets/about/3.jpg';
	import img4 from '$lib/assets/about/4.png';

	// ============================================================
	// TEXTOS DE ESTA PÁGINA
	// ============================================================
	// Para cambiar lo que dice la página, editá los textos de acá.
	// Cada texto está dos veces: primero en inglés ("en") y más abajo
	// en español ("es"). Si cambiás uno, acordate de cambiar el otro.
	// "seo" es el título de la pestaña y la descripción que muestra Google.

	// ------------------------------------------------------------
	// INGLÉS (las páginas de siempre)
	// ------------------------------------------------------------
	const en = {
		seo: {
			title: 'About | Augusto Bosco — Composer & Orchestrator',
			description:
				'Learn about Augusto Bosco’s background in composition, orchestration, music production, live ensemble work and scoring for animation, film and interactive media.'
		},

		bio: [
			`I’m a composer, orchestrator and music producer focused on music for animation, film and interactive media. I hold a Bachelor’s Degree in Cinematic Music from the Pontifical Catholic University of Argentina (UCA), where I studied composition, orchestration, harmony, film scoring and music production.`,

			`I had the opportunity to compose and orchestrate original works that were rehearsed and performed by live ensembles. This gave me practical experience taking music beyond the mockup: preparing conductor scores and instrumental parts, attending rehearsals, communicating with conductors and performers, and hearing firsthand how musical decisions translate from the studio into live performance.`,

			`That experience became an important part of the way I approach scoring today. My background allows me to move through the complete musical process: Composition → Orchestration → Mockup Production → Score Preparation → Live Performance → Audio Post-Production.`,

			`My approach combines a strong classical foundation with modern music production. I adapt to the identity and creative direction of each project, whether developing a score from its initial musical concept through orchestration and production, or integrating into an existing music team to provide additional music, arrangements, orchestration, mockups, score preparation and other production support. My work is centered around musical storytelling. I’m particularly interested in animation and story-driven projects where music can contribute directly to character, atmosphere, pacing and worldbuilding. Stylistically, my work ranges from traditional orchestral writing to modern hybrid production.`,

			`My primary tools include Nuendo, Pro Tools, Ableton Live and Dorico, alongside professional production tools and virtual instruments. I also have experience with interactive-audio workflows using Wwise and FMOD.`,

			`I speak Spanish and English and I’m currently studying Japanese (JLPT N4). Based in Argentina, I’m available to work remotely with composers, directors, producers and creative teams internationally.`
		],

		servicesTitle: 'SERVICES',

		services: [
			{
				title: 'Music Composition & Scoring',
				description:
					'Original orchestral and hybrid music developed around the narrative, characters and visual identity of each project, from initial concept through final production and delivery.'
			},
			{
				title: 'Orchestration & Mockups',
				description:
					'Orchestration, arrangement, score preparation and detailed mockups for live or virtual production, working either from my own compositions or material provided by another composer.'
			},
			{
				title: 'Music Production & Additional Support',
				description:
					'Additional music, creative and technical feedback, editing, stem preparation and production support for composers and creative teams, available on a per-cue, episode or complete-project basis.'
			}
		],

		serviceAlts: ['film', 'music file', 'sound wave'],
		picAlt: 'pic',
		footerCredit: 'Website by Zokalyx'
	};

	// ------------------------------------------------------------
	// ESPAÑOL (las mismas páginas en /es/)
	// ------------------------------------------------------------
	const es: typeof en = {
		seo: {
			title: 'Sobre mí | Augusto Bosco — Compositor y orquestador',
			description:
				'La formación y la experiencia de Augusto Bosco en composición, orquestación, producción musical, trabajo con ensambles en vivo y música para animación, cine y medios interactivos.'
		},

		bio: [
			`Soy compositor, orquestador y productor musical, enfocado en música para animación, cine y medios interactivos. Me gradué como Licenciado en Música Cinematográfica en la Pontificia Universidad Católica Argentina (UCA), donde estudié composición, orquestación, armonía, música para cine y producción musical.`,

			`Tuve la oportunidad de componer y orquestar obras originales que fueron ensayadas e interpretadas por ensambles en vivo. Eso me dio experiencia práctica para llevar la música más allá del mockup: preparar partituras de director y particellas, asistir a los ensayos, comunicarme con directores e intérpretes, y escuchar de primera mano cómo las decisiones musicales pasan del estudio a la interpretación en vivo.`,

			`Esa experiencia se volvió una parte importante de mi manera de abordar hoy la música para imagen. Mi formación me permite recorrer todo el proceso musical: Composición → Orquestación → Producción de mockups → Preparación de partituras → Interpretación en vivo → Postproducción de audio.`,

			`Mi enfoque combina una sólida base clásica con la producción musical moderna. Me adapto a la identidad y a la dirección creativa de cada proyecto, ya sea desarrollando una banda sonora desde su concepto musical inicial hasta la orquestación y la producción, o sumándome a un equipo musical existente para aportar música adicional, arreglos, orquestación, mockups, preparación de partituras y otras tareas de producción. Mi trabajo gira en torno a la narración musical. Me interesan especialmente la animación y los proyectos guiados por la historia, donde la música puede aportar directamente a los personajes, la atmósfera, el ritmo y la construcción del mundo. En lo estilístico, mi trabajo va desde la escritura orquestal tradicional hasta la producción híbrida moderna.`,

			`Mis herramientas principales son Nuendo, Pro Tools, Ableton Live y Dorico, junto con herramientas profesionales de producción e instrumentos virtuales. También tengo experiencia en flujos de trabajo de audio interactivo con Wwise y FMOD.`,

			`Hablo español e inglés, y actualmente estudio japonés (JLPT N4). Desde Argentina, estoy disponible para trabajar a distancia con compositores, directores, productores y equipos creativos de todo el mundo.`
		],

		servicesTitle: 'SERVICIOS',

		services: [
			{
				title: 'Composición y bandas sonoras',
				description:
					'Música original orquestal e híbrida, desarrollada en torno a la narrativa, los personajes y la identidad visual de cada proyecto, desde el concepto inicial hasta la producción final y la entrega.'
			},
			{
				title: 'Orquestación y mockups',
				description:
					'Orquestación, arreglos, preparación de partituras y mockups detallados para producción en vivo o virtual, a partir de mis propias composiciones o de material de otro compositor.'
			},
			{
				title: 'Producción musical y apoyo adicional',
				description:
					'Música adicional, comentarios creativos y técnicos, edición, preparación de stems y apoyo de producción para compositores y equipos creativos, por cue, por episodio o por proyecto completo.'
			}
		],

		serviceAlts: ['película', 'partitura', 'onda de sonido'],
		picAlt: 'foto',
		footerCredit: 'Sitio web por Zokalyx'
	};

	// El idioma sale de la dirección: /es/... es español, el resto inglés.
	const idioma = $derived(idiomaDe(page.url.pathname));
	const t = $derived(idioma === 'es' ? es : en);
	const seo = $derived(t.seo);

	// Íconos de las tres tarjetas de servicios.
	// Se mantienen separados de los textos para no duplicar HTML/CSS.
	const serviceIcons = [Film, MusicFile, SoundWave];
</script>

<svelte:head>
	<title>{seo.title}</title>
	<meta name="description" content={seo.description} />
</svelte:head>

<Navbar selected="about" />

<section class="content">
	<div class="text">

		<!-- ======================================================== -->
		<!-- BIOGRAFÍA - EL TEXTO CAMBIA SEGÚN EL IDIOMA             -->
		<!-- ======================================================== -->

		{#each t.bio as paragraph}
			<p>{paragraph}</p>
		{/each}

		<h1 class="services">{t.servicesTitle}</h1>

		<!-- ======================================================== -->
		<!-- SERVICIOS - MISMO DISEÑO, TEXTO SEGÚN EL IDIOMA         -->
		<!-- ======================================================== -->

		{#each t.services as service, index}
			<div class="service">
				<img
					src={serviceIcons[index]}
					alt={t.serviceAlts[index]}
					class="svg"
				/>

				<div class="service-text">
					<p class="service-title">{service.title}</p>

					<p class="service-content">
						{service.description}
					</p>
				</div>
			</div>
		{/each}

	</div>

	<div class="pics">
		<img src={img1} alt={t.picAlt} />
		<img src={img2} alt={t.picAlt} />
		<img src={img3} alt={t.picAlt} />
		<img src={img4} alt={t.picAlt} />
	</div>
</section>

<!-- FOOTER -->
<div class="footer">
	© 2026 Augusto Bosco <br>
	{t.footerCredit}
</div>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,100..900;1,100..900&display=swap');

	:root {
		--radius: 1rem;
	}

	.services {
		font-size: 2rem;
		text-align: center;
		margin-top: 1rem;
	}

	.svg {
		transform: scale(0.5, 0.5);
	}

	.service-text {
		height: 100%;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		justify-content: center;
	}

	.service-title {
		text-align: left;
		font-size: 1.8rem;
	}

	.service-content {
		line-height: 1.2rem;
		color: rgb(198, 198, 198);
	}

	.service {
		display: grid;
		grid-template-columns: 1fr 3fr;
		gap: 1rem;
		background-color: rgb(33, 34, 55);
		padding-right: 3rem;
		padding-bottom: 0.08rem;
		align-items: center;
		border-radius: var(--radius);
	}

	.pics {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	
	.pics img {
		width: 100%;
		height: auto; /* Mantiene la proporción real, sin zoom ni recortes */
		border-radius: var(--radius);
		display: block;
	}

	.text {
		text-align: justify;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		color: white;
	}

	.content {
		width: 80%;

		/* ======================================================== */
		/* ESTE ES EL LÍMITE QUE EVITA QUE SE ROMPA EN PANTALLAS 2K */
		max-width: 1200px;
		/* ======================================================== */

		margin: 2rem auto 2rem auto;
		display: grid;
		grid-template-columns: 6fr 2fr;
		gap: 3rem;
		font-family: 'Raleway';
		align-items: start; /* Evita que la columna de fotos se estire */
	}

	/* ESTILOS DEL FOOTER */
	.footer {
		margin-top: 2rem;
		margin-bottom: 3rem;
		text-align: center;
		color: rgba(255, 255, 255, 0.4);
		font-size: 0.85rem;
		letter-spacing: 0.05em;
		line-height: 1.8;
		font-family: 'Raleway', sans-serif;
	}

	@media (max-width: 768px) {
		.content {
			grid-template-columns: 1fr;
			margin: 1.5rem auto 1.5rem auto;
			width: 85%;
		}

		.service {
			grid-template-columns: 0fr 1fr;
			padding-right: 1rem;
			padding-top: 1rem;
			padding-bottom: 1rem;
		}

		.service-title {
			font-size: 1.25rem;
		}

		.text {
			text-align: left;
		}
	}
</style>