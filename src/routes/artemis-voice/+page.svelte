<script lang="ts">
	// ============================================================
	// ARTEMIS VOICE — PÁGINA DE PRODUCTO
	// ============================================================
	// Para conectar la compra y el video, cambiá solo estas constantes:
	//
	// CHECKOUT_URL    → el link de Gumroad (o del checkout que uses)
	// DEMO_YOUTUBE_ID → el ID del video de YouTube
	//                   (en https://www.youtube.com/watch?v=ABC123xyz es ABC123xyz)
	// SUPPORT_EMAIL   → el email de soporte que aparece al final
	// DEMO_URL        → la descarga de la demo (botón de arriba). Es el mismo zip que se vende: sin licencia,
	//                   Artemis funciona como demo. Con cada versión nueva, poné el zip en
	//                   static/artemis-voice/download/ con el nombre Artemis-Voice-Windows-VST3.zip
	//
	// Las capturas se cargan desde static/artemis-voice/. Son de la v1.2 (orchestrator*.png: el modo orquestador).
	// Los videos de instalación (propios, sin YouTube) están en
	// static/artemis-voice/setup/: install (.mp4 + póster .webp). Los de Nuendo y Ableton se quitaron (mostraban una versión vieja).
	// Todos los textos de la página están más abajo, en inglés ("en") y en
	// español ("es"): la versión en español es /es/artemis-voice/.

	const CHECKOUT_URL: string = 'https://augustobloom.gumroad.com/l/artemisvoice';
	const DEMO_YOUTUBE_ID: string = 'G404Dqv6Aws';
	const SUPPORT_EMAIL = 'augustobosco0@gmail.com';
	const DEMO_URL: string = '/artemis-voice/download/Artemis-Voice-Windows-VST3.zip';

	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { idiomaDe, enIdioma } from '$lib/idioma';
	import StudioFrame from '$lib/artemis-voice/StudioFrame.svelte';
	import VoiceLines from '$lib/artemis-voice/VoiceLines.svelte';
	import Icon from '$lib/artemis-voice/Icon.svelte';
	import SetupGuide from '$lib/artemis-voice/SetupGuide.svelte';
	import { VOICE_COLORS } from '$lib/artemis-voice/voicing';
	// La versión publicada: la misma que avisa a Artemis de una versión nueva (no hace falta tocarla acá)
	import latest from '../../../static/artemis-voice/latest.json';

	const IMAGE_FOLDER = '/artemis-voice';
	const SETUP_FOLDER = '/artemis-voice/setup';
	const ALERT_RED = '#ff4d5a';

	// Sizes of the captures (keeps the layout steady while they load)
	const IMAGE_SIZES: Record<string, { width: number; height: number }> = {
		'hero-edit.png': { width: 2640, height: 1500 },
		'orchestrator.png': { width: 2640, height: 1500 },
		'orchestrator-menu.png': { width: 2100, height: 1290 },
		'orchestrator-dynamics.png': { width: 2100, height: 1290 },
		'counterpoint.png': { width: 2100, height: 1290 },
		'harmony.png': { width: 2100, height: 1290 },
		'arrange-view.png': { width: 2400, height: 1410 },
		'settings.png': { width: 2100, height: 1290 }
	};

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
			title: 'Artemis Voice — VST3 Voice Leading & Orchestration Engine | Augusto Bosco',
			description:
				'Artemis Voice is a VST3 instrument for Windows that writes four-voice harmony around your melody, flags counterpoint errors in real time, lets you orchestrate it note by note and plays it through Kontakt, SINE, HALion or any VST3 instrument loaded inside. $25, free demo.',
			ogTitle: 'Artemis Voice — Voice Leading & Orchestration for your DAW'
		},

		nav: {
			overview: 'Overview',
			features: 'Features',
			workflow: 'Workflow',
			specs: 'Specs',
			setup: 'Setup',
			faq: 'FAQ',
			portfolio: 'Back to portfolio',
			portfolioShort: 'Portfolio', // lo que dice el botón en teléfonos
			otroIdioma: 'Español', // link a la misma página en español
			otroIdiomaCorto: 'ES' // lo mismo, en teléfonos
		},

		hero: {
			badge: 'VST3 INSTRUMENT · WINDOWS 64-BIT',
			title: 'From melody to orchestra, at the speed of thought.',
			subtitle:
				'Give Artemis Voice a melody: it writes the other three voices with real voice leading and flags counterpoint errors while you edit. Then orchestrate it note by note and hear it through Kontakt, SINE, HALion or any VST3 instrument loaded right inside the plugin.',
			buy: 'Buy Artemis Voice — $25',
			demo: 'Download the free demo',
			demoNote: 'Free demo for Windows (VST3). A license unlocks MIDI out, the orchestrator, instruments inside Artemis and everything else.',
			imageAlt:
				'Artemis Voice in the Edit view: four colored voices in a piano roll, chord symbols above them, the melody passing from the soprano to the tenor and a parallel-fifths warning in red.',
			indicators: [
				{
					title: 'Real-time counterpoint',
					body: 'Parallels, hidden fifths and unresolved sevenths flagged as you write.'
				},
				{
					title: 'Dual-tier harmony',
					body: 'Structural chords, and the linear chords that move inside them.'
				},
				{
					title: 'Orchestrator mode',
					body: 'Up to 16 instruments, with lines that move freely between the voices.'
				},
				{
					title: 'Your instruments inside',
					body: 'Kontakt, SINE, HALion or any VST3 instrument, playing inside Artemis.'
				}
			]
		},

		video: {
			title: 'Meet Artemis Voice',
			body: 'One minute with the voice-leading engine at the heart of Artemis Voice: four real voices, mistakes caught as you write, MIDI ready for your DAW.',
			play: 'Play the trailer',
			soon: 'Demo video coming soon',
			soonDetail: 'Meanwhile, the screens below are the real plugin.',
			frameTitle: 'Artemis Voice trailer'
		},

		featuresTitle: 'A harmony partner that knows the rules',
		featuresIntro:
			'Artemis Voice writes like a trained arranger, checks like a strict teacher and lets you hear the result with your own orchestra. You keep the last word on every note.',

		features: [
			{
				id: 'counterpoint',
				title: 'Real-time voice leading and counterpoint',
				body: 'Artemis listens to soprano, alto, tenor and bass at once. Parallel fifths and octaves, fifths and octaves approached by leap, sevenths that rise and leading tones that fall are marked on the notes the moment they appear, with a label that says exactly what went wrong.',
				points: [
					'Auto-Lead on (S): move one note and Artemis re-voices the free parts around it.',
					'Auto-Lead off: you lead every voice. Artemis reads the chord you formed and flags errors without touching a note.',
					'A faint chord-tone guide shows the nearest chord tones above and below a note that falls outside its chord.'
				],
				image: 'counterpoint.png',
				alt: 'The bass voice in focus, with a parallel fifth between soprano and bass marked in red.',
				badges: ['P5 · Parallel fifths', 'Auto-Lead (S)']
			},
			{
				id: 'harmony',
				title: 'Dual-tier harmony and explicit modulations',
				body: 'Harmony lives on two floors: structural chords that hold a passage together, and linear chords anchored to single melody notes that follow them when you edit.',
				points: [
					'Type a chord the way you would say it, like I, V6/5, V/V, bVI or N6, and pick it from a list filtered for that bar.',
					'Secondary dominants, borrowed chords and augmented sixths are all in the list, in the key of that point.',
					'Artemis never guesses the key. You declare each modulation, and the pivot chord shows its double function (I = IV).'
				],
				image: 'harmony.png',
				alt: 'The chord search box open over the harmony lane, listing V and secondary dominants.',
				badges: ['Pivot · I = IV', 'Type “V65”, press Enter']
			},
			{
				id: 'orchestrator',
				title: 'Orchestrate it, note by note',
				body: 'Tick Orchestrator and every note shows a small circle. Choose the instruments that play it, then carry each line on to later notes, across the voices: the cellos can leave the bass to take over the tenor’s melody while the double basses come in underneath. You sketch the orchestration on harmony that already follows the rules, and see at a glance the register each instrument moves in.',
				points: [
					'Strings, woodwinds and brass in score order, Flute 2 and divisi (Violins 1 div. a / b), a percussion track, and instruments of your own with any name.',
					'Choose several notes with Ctrl + click and give them an instrument in two clicks. Notes that touch join into one line.',
					'Each instrument plays on its own MIDI channel, up to 16, and Drag MIDI gives you one track per instrument.'
				],
				image: 'orchestrator.png',
				alt: 'Artemis Voice in orchestrator mode: horn and strings over a four-voice harmony, the cellos’ line moving from the bass to the tenor’s melody, chord symbols above and a dynamics lane from p to f below.',
				badges: ['Up to 16 instruments', 'Lines across the voices']
			},
			{
				id: 'instruments',
				title: 'Your libraries inside Artemis',
				body: 'Load Kontakt, SINE, HALion or any VST3 instrument right inside Artemis. Every voice or instrument plays on its own channel, with the dynamics you write, so you hear something very close to the final result without routing a single MIDI track.',
				points: [
					'One track is enough: the sound comes out of Artemis, and your DAW saves the instrument and its sounds with the project.',
					'Dynamics per instrument, pp to ff with crescendos and diminuendos, sent as CC1 and as velocity.',
					'16 stereo outputs: each output of Kontakt or HALion can go to its own mixer channel.',
					'In Ableton Live too: inside Artemis, every instrument keeps its own channel.'
				],
				image: 'orchestrator-dynamics.png',
				alt: 'The cellos chosen in orchestrator mode: their line moves from the bass to the tenor’s melody at bar 5, and the dynamics lane below rises from p to f.',
				badges: ['p → f, as CC1 and velocity', 'Any VST3 instrument']
			},
			{
				id: 'editing',
				title: 'DAW-grade editing, two views',
				body: 'Switch between the Edit view (piano roll) and the Arrange view (one track per voice) with a single key, or take Artemis to true full screen.',
				points: [
					'Double-click and drag to draw a note to its length. One undo takes it back.',
					'Q quantizes onsets, W quantizes lengths, E joins notes legato.',
					'Every note you write, click or move is heard at once through your own libraries.',
					'Shift + click or Ctrl + click adds notes to the selection, as in any DAW.',
					'Hold R to scrub step by step and hear every voice that sounds at each onset.'
				],
				image: 'arrange-view.png',
				alt: 'The Arrange view: soprano, alto, tenor and bass on four separate tracks under the chord lanes.',
				badges: ['Edit ⇄ Arrange (Tab)', 'R · Step scrub']
			},
			{
				id: 'workflow-settings',
				title: 'Built for your workflow',
				body: 'Make Artemis look and respond the way you work, and it stays that way in every session.',
				points: [
					'Four themes, Artemis, Dark, Gray and Light, with a brightness control that keeps text and keys readable.',
					'Your own colors for the interface, the four voices and every instrument of the orchestrator, and four text sizes.',
					'Every keyboard shortcut can be remapped, and Space always stays your DAW’s play and stop.'
				],
				image: 'settings.png',
				alt: 'The Settings panel with color presets, a brightness slider and a color picker.',
				badges: ['Artemis · Dark · Gray · Light', 'Remappable shortcuts']
			}
		],

		glance: {
			title: 'At a glance',
			cards: [
				{
					icon: 'midi',
					title: 'Plays your instruments',
					body: 'Kontakt, SINE, HALion or any VST3 instrument inside Artemis, or the instruments in your DAW over MIDI.'
				},
				{
					icon: 'drag',
					title: 'Drag and drop to your DAW',
					body: 'All four voices, a single voice or, in orchestrator mode, one track per instrument, straight into your DAW as MIDI.'
				},
				{
					icon: 'license',
					title: 'Perpetual license',
					body: 'Pay once: no subscription, no account. Activate it once on up to three computers, then it works offline.'
				},
				{
					icon: 'sync',
					title: 'Native host sync',
					body: 'Plays in time with your DAW’s transport, tempo, meter and loops.'
				},
				{
					icon: 'channels',
					title: 'Up to 16 instruments',
					body: 'In orchestrator mode each instrument has its own MIDI channel. Ch 1–4 does the same for the four voices.'
				},
				{
					icon: 'chip',
					title: 'Lightweight C++ / JUCE 9',
					body: 'Native code that stays light on your CPU, so your libraries get the power.'
				}
			]
		},

		specs: {
			title: 'System requirements and compatibility',
			systemCaption: 'System requirements',
			system: [
				{ label: 'Operating system', value: 'Windows 10 or Windows 11, 64-bit' },
				{ label: 'Plug-in format', value: 'VST3 instrument with MIDI output and 16 stereo audio outputs' },
				{ label: 'Instruments inside', value: 'Any VST3 instrument on your computer (Kontakt, HALion, SINE, Opus...)' },
				{
					label: 'Download',
					value: '.zip with Artemis Voice.vst3, ready to copy into C:\\Program Files\\Common Files\\VST3'
				},
				{ label: 'Sounds', value: 'A preview sound for listening while you work. For the real sound, your own virtual instruments' },
				{ label: 'License', value: 'Perpetual, single payment. Activate once on up to three computers, then it works offline' },
				{ label: 'Demo', value: 'Free: write, capture, harmonize and listen. MIDI out, the orchestrator and instruments inside come with the license' },
				{ label: 'Price', value: '$25 USD' }
			],
			dawCaption: 'DAW compatibility',
			dawHeaders: { daw: 'DAW', status: 'Routing', detail: 'How it works' },
			daws: [
				{
					name: 'Nuendo / Cubase',
					status: 'Multichannel',
					detail:
						'Tested. Load your instrument inside Artemis, or send each voice or instrument to its own instrument through MIDI tracks set to Artemis’ output. Activate Outputs gives you the 16 stereo outputs. Capture, sync and drag and drop.'
				},
				{
					name: 'Ableton Live',
					status: 'Multichannel inside Artemis',
					detail:
						'Tested. Live merges a plug-in’s MIDI output into one channel, so load your instrument inside Artemis: there every voice or instrument keeps its own channel. Drag and drop works in full.'
				},
				{
					name: 'Other VST3 DAWs',
					status: 'Multichannel inside Artemis',
					detail:
						'Any DAW that loads VST3 instruments can play Artemis with an instrument inside it. Sending its MIDI to other tracks on several channels depends on the DAW (Reaper supports it).'
				}
			]
		},

		// Videos de instalación y configuración. En cada paso, "t" es el
		// segundo del video donde empieza (marca la barra y la lista de pasos).
		setup: {
			title: 'How to install and set up',
			intro:
				'Install Artemis Voice on Windows. Each step is listed under the video: click one to jump to it.',
			player: {
				tablist: 'Setup videos',
				play: 'Play video',
				pause: 'Pause video',
				replay: 'Play again',
				loading: 'Loading video',
				fullscreen: 'Full screen',
				exitFullscreen: 'Exit full screen',
				seek: 'Video position',
				steps: 'Steps in this video'
			},
			guides: [
				{
					id: 'install',
					label: 'Installation (Windows)',
					shortLabel: 'Install',
					title: 'Video: installing Artemis Voice on Windows',
					duration: 26.4,
					steps: [
						{ t: 0, text: 'Extract the zip you downloaded.' },
						{ t: 7.3, text: 'Cut the Artemis Voice.vst3 folder.' },
						{ t: 12.5, text: 'Go to C:\\Program Files\\Common Files\\VST3.' },
						{ t: 18.1, text: 'Paste it there and confirm the administrator prompt.' },
						{ t: 22.5, text: 'Done: Artemis Voice is installed.' }
					],
					note: 'There is no installer: the .vst3 folder is the whole plug-in. The zip also has a shortcut, Drag Artemis Voice.vst3 here: drag the folder onto it to do the same. To remove it, delete that folder.'
				}
			]
		},

		faq: {
			title: 'Frequently asked questions',
			items: [
				{
					question: 'Does Artemis Voice include built-in sounds?',
					answer: [
						'It has a simple preview sound, so you can hear a voicing before you set anything up.',
						'For the real sound, load your own VST3 instrument inside Artemis (Kontakt, SINE, HALion, Opus or any other), or send Artemis’ MIDI to the instruments in your DAW.'
					]
				},
				{
					question: 'Which instruments can I load inside Artemis?',
					answer: [
						'Any VST3 instrument in your VST3 folder. Choose it from the instrument button and pick its sounds in its own window (in Kontakt, one instrument per MIDI channel). Your DAW saves it in the project with its sounds.',
						'NotePerformer only runs inside Sibelius, Dorico and Finale, so it cannot be loaded here.'
					]
				},
				{
					question: 'What can I do in orchestrator mode?',
					answer: [
						'Give each note the instruments that play it and build each instrument’s line across the voices: up to 16 instruments in score order, with divisi, a percussion track and instruments you name yourself.',
						'Each instrument plays on its own MIDI channel with its own dynamics (pp to ff, crescendos and diminuendos), and Drag MIDI exports one track per instrument. Untick the box and Artemis is back to the four voices; your orchestration is kept.'
					]
				},
				{
					question: 'How does it work with Ableton Live vs. Nuendo/Cubase?',
					answer: [
						'In both, the simplest way is to load your instrument inside Artemis: one track, and every voice or instrument on its own channel. To capture a melody, send your melody track to Artemis.',
						'In Nuendo and Cubase you can also create MIDI tracks that take Artemis’ output (Ch 1–4, or one channel per instrument in orchestrator mode). Ableton Live merges a plug-in’s MIDI into one channel, so outside Artemis use All Ch 1, or drag single voices or instruments onto separate MIDI tracks.'
					]
				},
				{
					question: 'Is there an account, an activation or a subscription?',
					answer: [
						'No account and no subscription: you pay once. You activate Artemis Voice once on each computer, up to three per purchase, with the license key in your receipt. After that it never needs the internet.',
						'Changing computers? On the activation page, in My computers, you free the one you no longer use and activate the new one, on your own.',
						'Until it is activated it runs as a free demo, so you can try it first.'
					]
				},
				{
					question: 'How do I install Artemis Voice?',
					answer: [
						'Unzip the download and copy Artemis Voice.vst3 into C:\\Program Files\\Common Files\\VST3. There is no installer, and nothing else is added to your system.',
						'Open your DAW and rescan your plug-ins if it does not appear (in Nuendo and Cubase: Studio → VST Plug-in Manager).',
						'Every step is also on video in How to install and set up, above.'
					]
				},
				{
					question: 'Will there be updates / macOS support?',
					answer: [
						'Artemis Voice is in active development. When a new version is out, a dot appears on Artemis’ menu and buyers download it from their Gumroad library, keeping their activation.',
						'A macOS version is planned but has no date yet. Windows comes first.'
					]
				}
			]
		},

		final: {
			title: 'Bring Artemis Voice into your next session.',
			body: 'Four voices that follow the rules and an orchestra to try them on, in the DAW you already use.',
			buy: 'Buy Artemis Voice — $25',
			facts: '$25 USD · Free demo · Works offline once activated',
			supportLead: 'Questions or problems? Write to',
			back: '← Back to portfolio',
			trademark:
				'VST is a trademark of Steinberg Media Technologies GmbH, registered in Europe and other countries. Kontakt, HALion, SINE, Opus and other product names are trademarks of their respective owners, used here only to describe compatibility.',
			copyright: '© 2026 Augusto Bosco'
		}
	};

	// ------------------------------------------------------------
	// ESPAÑOL (las mismas páginas en /es/)
	// ------------------------------------------------------------
	const es: typeof en = {
		seo: {
			title: 'Artemis Voice — Plugin VST3 de conducción de voces y orquestación | Augusto Bosco',
			description:
				'Artemis Voice es un instrumento VST3 para Windows que escribe armonía a cuatro voces alrededor de tu melodía, marca los errores de contrapunto en tiempo real, te deja orquestarla nota por nota y la hace sonar con Kontakt, SINE, HALion o cualquier instrumento VST3 cargado dentro. USD 25, con demo gratis.',
			ogTitle: 'Artemis Voice — Conducción de voces y orquestación para tu DAW'
		},

		nav: {
			overview: 'Inicio',
			features: 'Funciones',
			workflow: 'Resumen',
			specs: 'Requisitos',
			setup: 'Instalación',
			faq: 'Preguntas',
			portfolio: 'Volver al portfolio',
			portfolioShort: 'Portfolio', // lo que dice el botón en teléfonos
			otroIdioma: 'English', // link a la misma página en inglés
			otroIdiomaCorto: 'EN' // lo mismo, en teléfonos
		},

		hero: {
			badge: 'INSTRUMENTO VST3 · WINDOWS 64 BITS',
			title: 'De la melodía a la orquesta, a la velocidad del pensamiento.',
			subtitle:
				'Dale una melodía a Artemis Voice: escribe las otras tres voces con conducción real y marca los errores de contrapunto mientras editas. Después orquéstala nota por nota y escúchala con Kontakt, SINE, HALion o cualquier instrumento VST3 cargado dentro del plugin.',
			buy: 'Comprar Artemis Voice — USD 25',
			demo: 'Descargar la demo gratis',
			demoNote: 'Demo gratis para Windows (VST3). La licencia habilita la salida MIDI, el orquestador, los instrumentos dentro de Artemis y todo lo demás.',
			imageAlt:
				'Artemis Voice en la vista Edit: cuatro voces de colores en un piano roll, los cifrados de los acordes encima, la melodía pasando de la soprano al tenor y un aviso de quintas paralelas en rojo.',
			indicators: [
				{
					title: 'Contrapunto en tiempo real',
					body: 'Paralelas, quintas ocultas y séptimas sin resolver, marcadas mientras escribes.'
				},
				{
					title: 'Armonía en dos niveles',
					body: 'Acordes estructurales y los acordes lineales que se mueven dentro de ellos.'
				},
				{
					title: 'Modo orquestador',
					body: 'Hasta 16 instrumentos, con líneas que pasan libremente de una voz a otra.'
				},
				{
					title: 'Tus instrumentos adentro',
					body: 'Kontakt, SINE, HALion o cualquier instrumento VST3, sonando dentro de Artemis.'
				}
			]
		},

		video: {
			title: 'Conoce Artemis Voice',
			body: 'Un minuto con el motor de conducción de voces que está en el corazón de Artemis Voice: cuatro voces reales, errores detectados mientras escribes y MIDI listo para tu DAW.',
			play: 'Reproducir el tráiler',
			soon: 'Video de demostración muy pronto',
			soonDetail: 'Mientras tanto, las pantallas de abajo son el plugin real.',
			frameTitle: 'Tráiler de Artemis Voice'
		},

		featuresTitle: 'Un compañero de armonía que conoce las reglas',
		featuresIntro:
			'Artemis Voice escribe como un arreglador formado, corrige como un profesor exigente y te deja escuchar el resultado con tu propia orquesta. La última palabra sobre cada nota siempre es tuya.',

		features: [
			{
				id: 'counterpoint',
				title: 'Conducción de voces y contrapunto en tiempo real',
				body: 'Artemis escucha a la vez a soprano, contralto, tenor y bajo. Las quintas y octavas paralelas, las quintas y octavas a las que se llega por salto, las séptimas que suben y las sensibles que bajan se marcan sobre las notas en cuanto aparecen, con una etiqueta que dice exactamente qué está mal.',
				points: [
					'Auto-Lead activado (S): mueve una nota y Artemis vuelve a distribuir las voces libres a su alrededor.',
					'Auto-Lead desactivado: tú conduces cada voz. Artemis lee el acorde que formaste y marca los errores sin tocar ninguna nota.',
					'Una guía tenue muestra las notas del acorde más cercanas, arriba y abajo, cuando una nota queda fuera de su acorde.'
				],
				image: 'counterpoint.png',
				alt: 'La voz del bajo en foco, con una quinta paralela entre soprano y bajo marcada en rojo.',
				badges: ['P5 · Quintas paralelas', 'Auto-Lead (S)']
			},
			{
				id: 'harmony',
				title: 'Armonía en dos niveles y modulaciones explícitas',
				body: 'La armonía vive en dos pisos: acordes estructurales que sostienen un pasaje y acordes lineales anclados a notas sueltas de la melodía, que las siguen cuando editas.',
				points: [
					'Escribe un acorde como lo dirías, por ejemplo I, V6/5, V/V, bVI o N6, y elígelo de una lista filtrada para ese compás.',
					'Las dominantes secundarias, los acordes prestados y las sextas aumentadas están todos en la lista, en la tonalidad de ese punto.',
					'Artemis nunca adivina la tonalidad. Tú declaras cada modulación, y el acorde pivote muestra su doble función (I = IV).'
				],
				image: 'harmony.png',
				alt: 'El buscador de acordes abierto sobre el carril de armonía, con V y las dominantes secundarias.',
				badges: ['Pivote · I = IV', 'Escribe “V65” y pulsa Enter']
			},
			{
				id: 'orchestrator',
				title: 'Orquéstalo nota por nota',
				body: 'Activa Orquestador y cada nota muestra un círculo pequeño. Elige los instrumentos que la tocan y lleva cada línea hacia las notas siguientes, de una voz a otra: los chelos pueden dejar el bajo para tomar la melodía del tenor mientras los contrabajos entran debajo. Bosquejas la orquestación sobre una armonía que ya respeta las reglas, y ves de un vistazo en qué registro se mueve cada instrumento.',
				points: [
					'Cuerdas, maderas y metales en orden de partitura, Flauta 2 y divisi (Violines 1 div. a / b), una pista de percusión e instrumentos propios con el nombre que quieras.',
					'Elige varias notas con Ctrl + clic y dales un instrumento en dos clics. Las notas que se tocan se unen en una sola línea.',
					'Cada instrumento suena en su propio canal MIDI, hasta 16, y Arrastrar MIDI te da una pista por instrumento.'
				],
				image: 'orchestrator.png',
				alt: 'Artemis Voice en modo orquestador: corno y cuerdas sobre una armonía a cuatro voces, la línea de los chelos pasando del bajo a la melodía del tenor, los cifrados encima y una pista de dinámicas de p a f debajo.',
				badges: ['Hasta 16 instrumentos', 'Líneas entre las voces']
			},
			{
				id: 'instruments',
				title: 'Tus librerías dentro de Artemis',
				body: 'Carga Kontakt, SINE, HALion o cualquier instrumento VST3 directamente dentro de Artemis. Cada voz o instrumento suena en su propio canal, con las dinámicas que escribes, así que escuchas algo muy cercano al resultado final sin enrutar ni una pista MIDI.',
				points: [
					'Con una pista alcanza: el sonido sale de Artemis, y tu DAW guarda el instrumento y sus sonidos con el proyecto.',
					'Dinámicas por instrumento, de pp a ff con crescendos y diminuendos, enviadas como CC1 y como velocity.',
					'16 salidas estéreo: cada salida de Kontakt o HALion puede ir a su propio canal del mezclador.',
					'También en Ableton Live: dentro de Artemis, cada instrumento conserva su propio canal.'
				],
				image: 'orchestrator-dynamics.png',
				alt: 'Los chelos elegidos en modo orquestador: su línea pasa del bajo a la melodía del tenor en el compás 5, y la pista de dinámicas de abajo sube de p a f.',
				badges: ['p → f, como CC1 y velocity', 'Cualquier instrumento VST3']
			},
			{
				id: 'editing',
				title: 'Edición al nivel de un DAW, en dos vistas',
				body: 'Pasa de la vista Edit (piano roll) a la vista Arrange (una pista por voz) con una sola tecla, o lleva Artemis a pantalla completa.',
				points: [
					'Haz doble clic y arrastra para dibujar una nota con su duración. Un solo deshacer la quita.',
					'Q cuantiza los ataques, W cuantiza las duraciones y E une las notas en legato.',
					'Cada nota que escribes, seleccionas o mueves suena al instante con tus propias librerías.',
					'Shift + clic o Ctrl + clic suma notas a la selección, como en cualquier DAW.',
					'Mantén R para avanzar paso a paso y escuchar todas las voces que suenan en cada ataque.'
				],
				image: 'arrange-view.png',
				alt: 'La vista Arrange: soprano, contralto, tenor y bajo en cuatro pistas separadas, debajo de los carriles de acordes.',
				badges: ['Edit ⇄ Arrange (Tab)', 'R · Paso a paso']
			},
			{
				id: 'workflow-settings',
				title: 'Hecho para tu forma de trabajar',
				body: 'Haz que Artemis se vea y responda a tu manera, y así se queda en cada sesión.',
				points: [
					'Cuatro temas, Artemis, Dark, Gray y Light, con un control de brillo que mantiene legibles el texto y las teclas.',
					'Tus propios colores para la interfaz, las cuatro voces y cada instrumento del orquestador, y cuatro tamaños de letra.',
					'Todos los atajos de teclado se pueden reasignar, y la barra espaciadora siempre sigue siendo el play y el stop de tu DAW.'
				],
				image: 'settings.png',
				alt: 'El panel Settings con colores predefinidos, un control de brillo y un selector de color.',
				badges: ['Artemis · Dark · Gray · Light', 'Atajos reasignables']
			}
		],

		glance: {
			title: 'De un vistazo',
			cards: [
				{
					icon: 'midi',
					title: 'Suena con tus instrumentos',
					body: 'Kontakt, SINE, HALion o cualquier instrumento VST3 dentro de Artemis, o los instrumentos de tu DAW por MIDI.'
				},
				{
					icon: 'drag',
					title: 'Arrastra y suelta en tu DAW',
					body: 'Las cuatro voces, una sola voz o, en modo orquestador, una pista por instrumento, directo a tu DAW como MIDI.'
				},
				{
					icon: 'license',
					title: 'Licencia perpetua',
					body: 'Pagas una vez: sin suscripción, sin cuenta. Lo activas una vez en hasta tres computadoras y después funciona sin internet.'
				},
				{
					icon: 'sync',
					title: 'Sincronía nativa con el DAW',
					body: 'Va a tiempo con el transporte, el tempo, el compás y los loops de tu DAW.'
				},
				{
					icon: 'channels',
					title: 'Hasta 16 instrumentos',
					body: 'En modo orquestador cada instrumento tiene su propio canal MIDI. Ch 1–4 hace lo mismo con las cuatro voces.'
				},
				{
					icon: 'chip',
					title: 'Ligero: C++ / JUCE 9',
					body: 'Código nativo que apenas usa tu CPU, para que la potencia quede para tus librerías.'
				}
			]
		},

		specs: {
			title: 'Requisitos del sistema y compatibilidad',
			systemCaption: 'Requisitos del sistema',
			system: [
				{ label: 'Sistema operativo', value: 'Windows 10 o Windows 11, 64 bits' },
				{ label: 'Formato del plugin', value: 'Instrumento VST3 con salida MIDI y 16 salidas de audio estéreo' },
				{ label: 'Instrumentos dentro', value: 'Cualquier instrumento VST3 de tu computadora (Kontakt, HALion, SINE, Opus...)' },
				{
					label: 'Descarga',
					value: '.zip con Artemis Voice.vst3, listo para copiar en C:\\Program Files\\Common Files\\VST3'
				},
				{ label: 'Sonidos', value: 'Un sonido de prueba para escuchar mientras trabajas. Para el sonido real, tus propios instrumentos virtuales' },
				{ label: 'Licencia', value: 'Perpetua, pago único. Se activa una vez en hasta tres computadoras y después funciona sin internet' },
				{ label: 'Demo', value: 'Gratis: escribe, captura, armoniza y escucha. La salida MIDI, el orquestador y los instrumentos dentro vienen con la licencia' },
				{ label: 'Precio', value: 'USD 25' }
			],
			dawCaption: 'Compatibilidad con DAWs',
			dawHeaders: { daw: 'DAW', status: 'Enrutamiento', detail: 'Cómo funciona' },
			daws: [
				{
					name: 'Nuendo / Cubase',
					status: 'Multicanal',
					detail:
						'Probado. Carga tu instrumento dentro de Artemis, o manda cada voz o instrumento a su propio instrumento con pistas MIDI que toman la salida de Artemis. Activate Outputs te da las 16 salidas estéreo. Captura, sincronía y arrastrar y soltar.'
				},
				{
					name: 'Ableton Live',
					status: 'Multicanal dentro de Artemis',
					detail:
						'Probado. Live junta la salida MIDI de un plugin en un solo canal, así que carga tu instrumento dentro de Artemis: ahí cada voz o instrumento conserva su propio canal. Arrastrar y soltar funciona por completo.'
				},
				{
					name: 'Otros DAWs VST3',
					status: 'Multicanal dentro de Artemis',
					detail:
						'Cualquier DAW que cargue instrumentos VST3 puede tocar Artemis con un instrumento dentro. Mandar su MIDI a otras pistas en varios canales depende del DAW (Reaper lo permite).'
				}
			]
		},

		// Videos de instalación y configuración. En cada paso, "t" es el
		// segundo del video donde empieza (marca la barra y la lista de pasos).
		setup: {
			title: 'Cómo instalarlo y configurarlo',
			intro:
				'Instala Artemis Voice en Windows. Debajo del video están todos los pasos: haz clic en uno para saltar a ese momento.',
			player: {
				tablist: 'Videos de configuración',
				play: 'Reproducir el video',
				pause: 'Pausar el video',
				replay: 'Volver a reproducir',
				loading: 'Cargando el video',
				fullscreen: 'Pantalla completa',
				exitFullscreen: 'Salir de pantalla completa',
				seek: 'Posición del video',
				steps: 'Pasos de este video'
			},
			guides: [
				{
					id: 'install',
					label: 'Instalación (Windows)',
					shortLabel: 'Instalación',
					title: 'Video: cómo instalar Artemis Voice en Windows',
					duration: 26.4,
					steps: [
						{ t: 0, text: 'Extrae el zip que descargaste.' },
						{ t: 7.3, text: 'Corta la carpeta Artemis Voice.vst3.' },
						{ t: 12.5, text: 'Ve a C:\\Program Files\\Common Files\\VST3.' },
						{ t: 18.1, text: 'Pégala ahí y confirma el aviso de administrador.' },
						{ t: 22.5, text: 'Listo: Artemis Voice está instalado.' }
					],
					note: 'No hay instalador: la carpeta .vst3 es el plugin completo. El zip también trae un acceso directo, Drag Artemis Voice.vst3 here: arrastra la carpeta encima y hace lo mismo. Para quitarlo, borra esa carpeta.'
				}
			]
		},

		faq: {
			title: 'Preguntas frecuentes',
			items: [
				{
					question: '¿Artemis Voice incluye sonidos propios?',
					answer: [
						'Trae un sonido de prueba simple, para que puedas escuchar una disposición de las voces antes de configurar nada.',
						'Para el sonido real, carga tu propio instrumento VST3 dentro de Artemis (Kontakt, SINE, HALion, Opus o cualquier otro), o manda el MIDI de Artemis a los instrumentos de tu DAW.'
					]
				},
				{
					question: '¿Qué instrumentos puedo cargar dentro de Artemis?',
					answer: [
						'Cualquier instrumento VST3 de tu carpeta VST3. Lo eliges desde el botón de instrumento y eliges sus sonidos en su propia ventana (en Kontakt, un instrumento por canal MIDI). Tu DAW lo guarda en el proyecto con sus sonidos.',
						'NotePerformer solo funciona dentro de Sibelius, Dorico y Finale, así que no se puede cargar aquí.'
					]
				},
				{
					question: '¿Qué puedo hacer en el modo orquestador?',
					answer: [
						'Darle a cada nota los instrumentos que la tocan y armar la línea de cada instrumento a través de las voces: hasta 16 instrumentos en orden de partitura, con divisi, una pista de percusión e instrumentos con el nombre que tú elijas.',
						'Cada instrumento suena en su propio canal MIDI con sus propias dinámicas (de pp a ff, crescendos y diminuendos), y Arrastrar MIDI exporta una pista por instrumento. Si desactivas la casilla, Artemis vuelve a las cuatro voces y tu orquestación se conserva.'
					]
				},
				{
					question: '¿Cómo funciona en Ableton Live y en Nuendo/Cubase?',
					answer: [
						'En los dos, lo más simple es cargar tu instrumento dentro de Artemis: una sola pista, y cada voz o instrumento en su propio canal. Para capturar una melodía, envía tu pista de melodía a Artemis.',
						'En Nuendo y Cubase también puedes crear pistas MIDI que tomen la salida de Artemis (Ch 1–4, o un canal por instrumento en modo orquestador). Ableton Live junta el MIDI de un plugin en un solo canal, así que fuera de Artemis usa All Ch 1, o arrastra voces o instrumentos sueltos a pistas MIDI separadas.'
					]
				},
				{
					question: '¿Hace falta una cuenta, una activación o una suscripción?',
					answer: [
						'Sin cuenta y sin suscripción: pagas una vez. Activas Artemis Voice una vez en cada computadora, hasta tres por compra, con la clave de licencia de tu recibo. Después no necesita internet nunca más.',
						'¿Cambias de computadora? En la página de activación, en Mis computadoras, liberas la que ya no usas y activas la nueva, por tu cuenta.',
						'Mientras no está activado funciona como demo gratis, así que puedes probarlo antes.'
					]
				},
				{
					question: '¿Cómo instalo Artemis Voice?',
					answer: [
						'Descomprime la descarga y copia Artemis Voice.vst3 en C:\\Program Files\\Common Files\\VST3. No hay instalador y no se agrega nada más a tu sistema.',
						'Abre tu DAW y vuelve a escanear los plugins si no aparece (en Nuendo y Cubase: Studio → VST Plug-in Manager).',
						'Todos los pasos están también en video, en Cómo instalarlo y configurarlo, más arriba.'
					]
				},
				{
					question: '¿Habrá actualizaciones o versión para macOS?',
					answer: [
						'Artemis Voice está en desarrollo activo. Cuando sale una versión nueva aparece un punto en el menú de Artemis, y quien lo compró la descarga desde su biblioteca de Gumroad sin volver a activarlo.',
						'Hay una versión para macOS planeada, pero todavía no tiene fecha. Windows va primero.'
					]
				}
			]
		},

		final: {
			title: 'Lleva Artemis Voice a tu próxima sesión.',
			body: 'Cuatro voces que siguen las reglas y una orquesta para probarlas, en el DAW que ya usas.',
			buy: 'Comprar Artemis Voice — USD 25',
			facts: 'USD 25 · Demo gratis · Funciona sin internet una vez activado',
			supportLead: '¿Preguntas o problemas? Escribe a',
			back: '← Volver al portfolio',
			trademark:
				'VST es una marca registrada de Steinberg Media Technologies GmbH, registrada en Europa y otros países. Kontakt, HALion, SINE, Opus y otros nombres de productos son marcas de sus respectivos dueños y se usan aquí solo para describir la compatibilidad.',
			copyright: '© 2026 Augusto Bosco'
		}
	};

	// El idioma sale de la dirección: /es/... es español, el resto inglés.
	const idioma = $derived(idiomaDe(page.url.pathname));
	const t = $derived(idioma === 'es' ? es : en);
	const seo = $derived(t.seo);
	const otroIdioma = $derived(idioma === 'es' ? 'en' : 'es');

	// ============================================================
	// SEO: LA FICHA DEL PRODUCTO PARA GOOGLE (datos estructurados)
	// ============================================================
	// Google lee esto para saber qué es Artemis Voice: nombre, precio, sistema, versión y capturas.
	// Todo sale de lo que ya está en la página (los textos de "seo", el precio, CHECKOUT_URL,
	// DEMO_URL y latest.json). Si cambia el precio, cambialo también acá (PRICE_USD).
	const SITE_URL = 'https://augustobosco.com';
	const PRICE_USD = '25';
	const pageUrl = $derived(`${SITE_URL}${page.url.pathname}`);
	const productData = $derived({
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'Artemis Voice',
		description: seo.description,
		url: pageUrl,
		applicationCategory: 'MultimediaApplication',
		applicationSubCategory: idioma === 'es' ? 'Plugin VST3' : 'VST3 plug-in',
		operatingSystem: 'Windows 10, Windows 11 (64-bit)',
		softwareVersion: latest.version,
		image: `${SITE_URL}${IMAGE_FOLDER}/hero-edit.png`,
		screenshot: ['hero-edit.png', 'orchestrator.png', 'counterpoint.png', 'harmony.png', 'arrange-view.png'].map(
			(file) => `${SITE_URL}${IMAGE_FOLDER}/${file}`
		),
		featureList: t.features.map((feature) => feature.title),
		downloadUrl: `${SITE_URL}${DEMO_URL}`,
		offers: {
			'@type': 'Offer',
			price: PRICE_USD,
			priceCurrency: 'USD',
			availability: 'https://schema.org/InStock',
			url: CHECKOUT_URL
		},
		author: { '@type': 'Person', name: 'Augusto Bosco', url: `${SITE_URL}/` }
	});
	// Dentro de la página va como un <script type="application/ld+json"> (el "<" escrito así no puede cerrarlo)
	const productScript = $derived(
		`<script type="application/ld+json">${JSON.stringify(productData).replace(/</g, '\\u003c')}</` + `script>`
	);

	const sections = $derived([
		{ id: 'overview', label: t.nav.overview },
		{ id: 'features', label: t.nav.features },
		{ id: 'workflow', label: t.nav.workflow },
		{ id: 'specs', label: t.nav.specs },
		{ id: 'setup', label: t.nav.setup },
		{ id: 'faq', label: t.nav.faq }
	]);

	// Each setup video takes a voice color, like the feature blocks
	const setupGuides = $derived(
		t.setup.guides.map((guide, i) => ({
		...guide,
		color: VOICE_COLORS[i],
		src: `${SETUP_FOLDER}/${guide.id}.mp4`,
		poster: `${SETUP_FOLDER}/${guide.id}.webp`
		}))
	);

	const checkoutReady = CHECKOUT_URL !== '#' && CHECKOUT_URL !== '';
	const hasVideo = DEMO_YOUTUBE_ID.trim() !== '';

	let activeSection = $state('overview');
	let playing = $state(false);

	function reducedMotion() {
		return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	}

	function goTo(event: MouseEvent, id: string) {
		const target = document.getElementById(id);
		if (!target) return;
		event.preventDefault();
		target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
		history.replaceState(history.state, '', `#${id}`);
	}

	function playDemo() {
		if (hasVideo) playing = true;
	}

	// Which section is on screen (underlines its link in the product bar)
	onMount(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) activeSection = entry.target.id;
				}
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);

		for (const section of ['overview', 'features', 'workflow', 'specs', 'setup', 'faq']) {
			const element = document.getElementById(section);
			if (element) observer.observe(element);
		}

		return () => observer.disconnect();
	});
</script>

<svelte:head>
	<title>{seo.title}</title>
	<meta name="description" content={seo.description} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap"
	/>
	<meta property="og:title" content={seo.ogTitle} />
	<meta property="og:description" content={seo.description} />
	<meta property="og:type" content="product" />
	<meta property="og:url" content={pageUrl} />
	<meta property="og:site_name" content="Augusto Bosco" />
	<meta property="og:image" content="https://augustobosco.com/artemis-voice/hero-edit.png" />
	<meta property="og:image:width" content="2640" />
	<meta property="og:image:height" content="1500" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="theme-color" content="#05070b" />
	{@html productScript}
</svelte:head>

<div class="product">
	<!-- ======================================================== -->
	<!-- BARRA DEL PRODUCTO (fija al hacer scroll)               -->
	<!-- ======================================================== -->
	<header class="product-bar">
		<div class="bar-inner">

			<a class="brand" href="#overview" onclick={(event) => goTo(event, 'overview')}>
				<img src={`${IMAGE_FOLDER}/logo.png`} alt="" width="32" height="32" />
				<span>ARTEMIS VOICE</span>
			</a>

			<nav class="anchors" aria-label="Artemis Voice">
				{#each sections as section (section.id)}
					<a
						href={`#${section.id}`}
						class:current={activeSection === section.id}
						aria-current={activeSection === section.id ? 'true' : undefined}
						onclick={(event) => goTo(event, section.id)}
					>
						{section.label}
					</a>
				{/each}
			</nav>

			<!-- La misma página en el otro idioma -->
			<a
				class="lang-link"
				href={enIdioma(page.url.pathname, otroIdioma)}
				hreflang={otroIdioma}
				lang={otroIdioma}
				data-sveltekit-reload
			>
				<span class="label-long">{t.nav.otroIdioma}</span>
				<span class="label-short">{t.nav.otroIdiomaCorto}</span>
			</a>

			<!-- Vuelve a la página principal del portfolio -->
			<a class="portfolio-link" href={enIdioma('/', idioma)}>
				<span class="label-long">{t.nav.portfolio}</span>
				<span class="label-short">{t.nav.portfolioShort}</span>
			</a>
		</div>
	</header>

	<main>
		<!-- ======================================================== -->
		<!-- HERO                                                    -->
		<!-- ======================================================== -->
		<section id="overview" class="hero">
			<div class="hero-lights" aria-hidden="true"></div>

			<div class="hero-copy">
				<p class="badge">{t.hero.badge}</p>
				<h1>{t.hero.title}</h1>
				<p class="lede">{t.hero.subtitle}</p>

				<div class="actions">
					<a class="buy buy-large" href={CHECKOUT_URL} rel={checkoutReady ? 'noopener' : undefined}>
						{t.hero.buy}
					</a>
					<!-- La demo: un clic y se descarga el zip (sin licencia, Artemis funciona como demo) -->
					<a class="ghost" href={DEMO_URL} download rel="external">
						<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
							<circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" stroke-width="1.4" />
							<path d="M10 5.5v6.5M7 9.5l3 3 3-3M6.5 14.5h7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
						</svg>
						{t.hero.demo}
					</a>
				</div>
				<p class="demo-note">{t.hero.demoNote}</p>
			</div>

			<div class="hero-shot">
				<!-- The four voices come out from behind the interface -->
				<div class="hero-lines" aria-hidden="true">
					<VoiceLines />
				</div>
				<StudioFrame
					src={`${IMAGE_FOLDER}/hero-edit.png`}
					alt={t.hero.imageAlt}
					width={IMAGE_SIZES['hero-edit.png'].width}
					height={IMAGE_SIZES['hero-edit.png'].height}
					eager
				/>
			</div>

			<ul class="indicators">
				{#each t.hero.indicators as indicator, i (indicator.title)}
					<li style="--voice: {VOICE_COLORS[i]}">
						<h2>{indicator.title}</h2>
						<p>{indicator.body}</p>
					</li>
				{/each}
			</ul>
		</section>

		<!-- ======================================================== -->
		<!-- VIDEO / DEMO                                            -->
		<!-- ======================================================== -->
		<section id="demo" class="demo">
			<div class="section-head">
				<h2>{t.video.title}</h2>
				<p>{t.video.body}</p>
			</div>

			<div class="video-frame">
				{#if playing}
					<iframe
						src={`https://www.youtube-nocookie.com/embed/${DEMO_YOUTUBE_ID}?autoplay=1&rel=0`}
						title={t.video.frameTitle}
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
						allowfullscreen
					></iframe>
				{:else}
					<button
						class="poster"
						type="button"
						onclick={playDemo}
						disabled={!hasVideo}
						aria-label={hasVideo ? t.video.play : t.video.soon}
						style={hasVideo
							? `background-image: url(https://i.ytimg.com/vi/${DEMO_YOUTUBE_ID}/maxresdefault.jpg)`
							: undefined}
					>
						{#if !hasVideo}
							<span class="poster-art" aria-hidden="true">
								<VoiceLines />
							</span>
						{/if}
						<span class="play" aria-hidden="true">
							<svg viewBox="0 0 64 64">
								<circle cx="32" cy="32" r="31" />
								<path d="M26 20v24l19-12z" />
							</svg>
						</span>
						{#if !hasVideo}
							<span class="poster-text">
								<strong>{t.video.soon}</strong>
								<span>{t.video.soonDetail}</span>
							</span>
						{/if}
					</button>
				{/if}
			</div>
		</section>

		<!-- ======================================================== -->
		<!-- BLOQUES EDITORIALES (izquierda / derecha)               -->
		<!-- ======================================================== -->
		<section id="features" class="features">
			<div class="section-head">
				<h2>{t.featuresTitle}</h2>
				<p>{t.featuresIntro}</p>
			</div>

			{#each t.features as feature, i (feature.id)}
				<article class="feature" class:flip={i % 2 === 1} style="--voice: {VOICE_COLORS[i % VOICE_COLORS.length]}">
					<div class="feature-text">
						<span class="voice-tag" aria-hidden="true"></span>
						<h3>{feature.title}</h3>
						<p>{feature.body}</p>
						<ul>
							{#each feature.points as point (point)}
								<li>{point}</li>
							{/each}
						</ul>
					</div>

					<div class="feature-shot">
						<StudioFrame
							src={`${IMAGE_FOLDER}/${feature.image}`}
							alt={feature.alt}
							width={IMAGE_SIZES[feature.image].width}
							height={IMAGE_SIZES[feature.image].height}
							glow={VOICE_COLORS[i % VOICE_COLORS.length]}
							sketch={feature.image === 'arrange-view.png' ? 'arrange' : 'edit'}
							badges={feature.badges.map((text, b) => ({
								text,
								color: i === 0 && b === 0 ? ALERT_RED : VOICE_COLORS[i % VOICE_COLORS.length]
							}))}
						/>
					</div>
				</article>
			{/each}
		</section>

		<!-- ======================================================== -->
		<!-- DE UN VISTAZO                                           -->
		<!-- ======================================================== -->
		<section id="workflow" class="glance">
			<div class="section-head">
				<h2>{t.glance.title}</h2>
			</div>

			<ul class="glance-grid">
				{#each t.glance.cards as card (card.icon)}
					<li>
						<span class="glance-icon"><Icon name={card.icon} /></span>
						<h3>{card.title}</h3>
						<p>{card.body}</p>
					</li>
				{/each}
			</ul>
		</section>

		<!-- ======================================================== -->
		<!-- REQUISITOS Y COMPATIBILIDAD                             -->
		<!-- ======================================================== -->
		<section id="specs" class="specs">
			<div class="section-head">
				<h2>{t.specs.title}</h2>
			</div>

			<div class="spec-tables">
				<table class="system">
					<caption>{t.specs.systemCaption}</caption>
					<tbody>
						{#each t.specs.system as row (row.label)}
							<tr>
								<th scope="row">{row.label}</th>
								<td>{row.value}</td>
							</tr>
						{/each}
					</tbody>
				</table>

				<table class="daws">
					<caption>{t.specs.dawCaption}</caption>
					<thead>
						<tr>
							<th scope="col">{t.specs.dawHeaders.daw}</th>
							<th scope="col">{t.specs.dawHeaders.status}</th>
							<th scope="col">{t.specs.dawHeaders.detail}</th>
						</tr>
					</thead>
					<tbody>
						{#each t.specs.daws as daw (daw.name)}
							<tr>
								<th scope="row">{daw.name}</th>
								<td class="status" class:single={daw.status.includes('All Ch 1')}>{daw.status}</td>
								<td>{daw.detail}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</section>

		<!-- ======================================================== -->
		<!-- INSTALACIÓN Y CONFIGURACIÓN (VIDEOS PROPIOS)            -->
		<!-- ======================================================== -->
		<section id="setup" class="setup">
			<div class="section-head">
				<h2>{t.setup.title}</h2>
				<p>{t.setup.intro}</p>
			</div>

			<SetupGuide guides={setupGuides} labels={t.setup.player} />
		</section>

		<!-- ======================================================== -->
		<!-- PREGUNTAS FRECUENTES                                    -->
		<!-- ======================================================== -->
		<section id="faq" class="faq">
			<div class="section-head">
				<h2>{t.faq.title}</h2>
			</div>

			<div class="faq-list">
				{#each t.faq.items as item (item.question)}
					<details>
						<summary>
							<span>{item.question}</span>
							<span class="plus" aria-hidden="true"></span>
						</summary>
						<div class="answer">
							{#each item.answer as paragraph (paragraph)}
								<p>{paragraph}</p>
							{/each}
						</div>
					</details>
				{/each}
			</div>
		</section>

		<!-- ======================================================== -->
		<!-- CIERRE                                                  -->
		<!-- ======================================================== -->
		<section class="final">
			<div class="final-lines" aria-hidden="true">
				<VoiceLines />
			</div>
			<img class="final-logo" src={`${IMAGE_FOLDER}/logo.png`} alt="" width="112" height="112" />
			<h2>{t.final.title}</h2>
			<p>{t.final.body}</p>
			<a class="buy buy-large" href={CHECKOUT_URL} rel={checkoutReady ? 'noopener' : undefined}>
				{t.final.buy}
			</a>
			<p class="facts">{t.final.facts}</p>
		</section>
	</main>

	<footer class="legal">
		<p>
			{t.final.supportLead}
			<a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
		</p>
		<a class="ghost back-home" href={enIdioma('/', idioma)}>{t.final.back}</a>
		<p class="fine">{t.final.trademark}</p>
		<p class="fine">{t.final.copyright}</p>
	</footer>
</div>

<style>
	/* ======================================================== */
	/* BASE DE LA PÁGINA                                        */
	/* ======================================================== */

	.product {
		--abyss: #05070b;
		--graphite: #0c1119;
		--hairline: rgba(170, 195, 220, 0.12);
		--moonlight: #e9eef4;
		--silver: #93a1b3;
		--glacier: #5fd3e6;
		--display: 'Archivo', 'Segoe UI', system-ui, sans-serif;
		--text: 'Archivo', 'Segoe UI', system-ui, sans-serif;
		--bar-height: 4rem;

		position: relative;
		background: var(--abyss);
		color: var(--moonlight);
		font-family: var(--text);
		font-stretch: 100%;
		line-height: 1.6;
		overflow-x: clip;
		-webkit-font-smoothing: antialiased;
	}

	/* Headlines break into even lines */
	.product h1,
	.product h2,
	.product h3 {
		text-wrap: balance;
	}

	.product :global(a:focus-visible),
	.product :global(button:focus-visible),
	.product :global(summary:focus-visible) {
		outline: 2px solid var(--glacier);
		outline-offset: 3px;
		border-radius: 4px;
	}

	section[id] {
		scroll-margin-top: calc(var(--bar-height) + 1rem);
	}

	main > section {
		padding: 0 clamp(1.25rem, 5vw, 4rem);
	}

	.section-head {
		max-width: 46rem;
		margin: 0 auto 3rem;
		text-align: center;
	}

	.section-head h2 {
		margin: 0 0 0.75rem;
		font-family: var(--display);
		font-stretch: 118%;
		font-weight: 700;
		font-size: clamp(1.9rem, 3.6vw, 2.9rem);
		line-height: 1.08;
		letter-spacing: -0.015em;
	}

	.section-head p {
		margin: 0 auto;
		max-width: 38rem;
		color: var(--silver);
		font-size: 1.08rem;
	}

	/* ======================================================== */
	/* BARRA DEL PRODUCTO                                       */
	/* ======================================================== */

	.product-bar {
		position: sticky;
		top: 0;
		z-index: 90;
		background: rgba(6, 9, 14, 0.82);
		backdrop-filter: saturate(140%) blur(14px);
		-webkit-backdrop-filter: saturate(140%) blur(14px);
		border-bottom: 1px solid var(--hairline);
	}

	.bar-inner {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		height: var(--bar-height);
		max-width: 80rem;
		margin: 0 auto;
		padding: 0 clamp(1rem, 3vw, 2rem);
	}


	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		color: var(--moonlight);
		text-decoration: none;
		font-family: var(--display);
		font-stretch: 125%;
		font-weight: 700;
		font-size: 0.95rem;
		letter-spacing: 0.14em;
		white-space: nowrap;
	}

	.brand img {
		width: 32px;
		height: 32px;
		filter: drop-shadow(0 0 8px rgba(95, 211, 230, 0.45));
	}

	.anchors {
		display: flex;
		gap: 1.6rem;
		margin-left: auto;
	}

	.anchors a {
		position: relative;
		color: var(--silver);
		font-size: 0.9rem;
		text-decoration: none;
		padding: 0.4rem 0;
		transition: color 0.2s;
	}

	.anchors a:hover,
	.anchors a.current {
		color: var(--moonlight);
	}

	.anchors a.current::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -2px;
		height: 2px;
		border-radius: 2px;
		background: var(--glacier);
		box-shadow: 0 0 10px var(--glacier);
	}

	/* ======================================================== */
	/* BOTONES                                                  */
	/* ======================================================== */

	.buy {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		white-space: nowrap;
		text-decoration: none;
		font-weight: 700;
		color: #03161b;
		background: linear-gradient(180deg, #a8f0fb 0%, #5fd3e6 55%, #3fb8cd 100%);
		border-radius: 999px;
		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.6),
			0 0 0 1px rgba(95, 211, 230, 0.4),
			0 10px 30px -8px rgba(95, 211, 230, 0.55);
		transition:
			transform 0.15s,
			box-shadow 0.2s,
			filter 0.2s;
	}

	.buy:hover {
		filter: brightness(1.06);
		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.6),
			0 0 0 1px rgba(95, 211, 230, 0.6),
			0 14px 40px -8px rgba(95, 211, 230, 0.75);
	}

	.buy:active {
		transform: translateY(1px);
	}

	/* "Back to portfolio" in the product bar */
	.portfolio-link {
		display: inline-flex;
		align-items: center;
		white-space: nowrap;
		padding: 0.5rem 1.1rem;
		border-radius: 999px;
		font-size: 0.86rem;
		font-weight: 600;
		color: var(--moonlight);
		text-decoration: none;
		border: 1px solid rgba(190, 210, 230, 0.3);
		background: rgba(255, 255, 255, 0.03);
		transition:
			border-color 0.2s,
			background 0.2s;
	}

	.portfolio-link .label-short {
		display: none;
	}

	/* Link chico al otro idioma, al lado de "Back to portfolio" */
	.lang-link {
		color: var(--silver);
		font-size: 0.86rem;
		text-decoration: none;
		white-space: nowrap;
		transition: color 0.2s;
	}

	.lang-link:hover {
		color: var(--moonlight);
	}

	.lang-link .label-short {
		display: none;
	}

	/* En computadora, una línea finita lo separa de las secciones */
	@media (min-width: 901px) {
		.lang-link {
			padding-left: 1.5rem;
			border-left: 1px solid var(--hairline);
		}
	}

	.portfolio-link:hover {
		border-color: rgba(168, 230, 241, 0.7);
		background: rgba(95, 211, 230, 0.08);
	}

	.buy-large {
		padding: 0.95rem 1.9rem;
		font-size: 1.02rem;
	}

	.ghost {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.6rem;
		padding: 0.95rem 1.5rem;
		border-radius: 999px;
		color: var(--moonlight);
		text-decoration: none;
		font-weight: 600;
		border: 1px solid rgba(190, 210, 230, 0.28);
		background: rgba(255, 255, 255, 0.02);
		transition:
			border-color 0.2s,
			background 0.2s;
	}

	.ghost:hover {
		border-color: rgba(190, 210, 230, 0.6);
		background: rgba(255, 255, 255, 0.05);
	}

	.ghost svg {
		width: 1.25rem;
		height: 1.25rem;
	}

	/* ======================================================== */
	/* HERO                                                     */
	/* ======================================================== */

	.hero {
		position: relative;
		padding-top: clamp(4rem, 9vw, 7.5rem) !important;
		padding-bottom: 6rem !important;
		isolation: isolate;
	}

	/* Ambient light and a faint grid */
	.hero-lights {
		position: absolute;
		inset: 0;
		z-index: -2;
		background:
			radial-gradient(50% 38% at 50% 0%, rgba(95, 211, 230, 0.2), transparent 70%),
			radial-gradient(35% 30% at 15% 55%, rgba(180, 200, 225, 0.08), transparent 70%),
			radial-gradient(40% 35% at 85% 60%, rgba(95, 211, 230, 0.09), transparent 70%),
			linear-gradient(rgba(170, 195, 220, 0.05) 1px, transparent 1px) 0 0 / 64px 64px,
			linear-gradient(90deg, rgba(170, 195, 220, 0.05) 1px, transparent 1px) 0 0 / 64px 64px;
		mask-image: radial-gradient(80% 70% at 50% 30%, black 30%, transparent 85%);
		-webkit-mask-image: radial-gradient(80% 70% at 50% 30%, black 30%, transparent 85%);
	}

	.hero-lines {
		position: absolute;
		left: 50%;
		width: 100vw;
		transform: translateX(-50%);
		top: clamp(-11rem, -12vw, -5rem);
		height: clamp(16rem, 34vw, 30rem);
		z-index: -1;
		opacity: 0.8;
		mask-image: linear-gradient(180deg, transparent 0%, black 30%, black 100%);
		-webkit-mask-image: linear-gradient(180deg, transparent 0%, black 30%, black 100%);
	}

	.hero-copy {
		max-width: 62rem;
		margin: 0 auto;
		text-align: center;
	}

	.badge {
		display: inline-block;
		margin: 0 0 1.8rem;
		padding: 0.45rem 1rem;
		border-radius: 999px;
		font-size: 0.74rem;
		font-weight: 600;
		letter-spacing: 0.16em;
		color: #bfe9f1;
		border: 1px solid rgba(95, 211, 230, 0.35);
		background: rgba(95, 211, 230, 0.07);
	}

	.hero h1 {
		margin: 0 auto;
		max-width: 15ch;
		font-family: var(--display);
		font-stretch: 125%;
		font-weight: 800;
		font-size: clamp(2.5rem, 6.4vw, 5.6rem);
		line-height: 0.98;
		letter-spacing: -0.03em;
		background: linear-gradient(180deg, #ffffff 0%, #e3eaf2 55%, #9fb0c3 100%);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.lede {
		margin: 1.8rem auto 0;
		max-width: 40rem;
		font-size: clamp(1.05rem, 1.5vw, 1.22rem);
		color: #b9c5d3;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.9rem;
		margin-top: 2.4rem;
	}

	.demo-note {
		margin: 1rem auto 0;
		max-width: 34rem;
		font-size: 0.86rem;
		color: var(--moonlight);
		opacity: 0.7;
		text-align: center;
	}

	.hero-shot {
		position: relative;
		max-width: 72rem;
		margin: clamp(4.5rem, 9vw, 7.5rem) auto 0;
	}

	.indicators {
		list-style: none;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		max-width: 72rem;
		margin: 4.5rem auto 0;
		padding: 0;
		border-top: 1px solid var(--hairline);
	}

	.indicators li {
		padding: 1.6rem 1.4rem 0 1.4rem;
		border-left: 1px solid var(--hairline);
		position: relative;
	}

	.indicators li:first-child {
		border-left: none;
		padding-left: 0;
	}

	.indicators li::before {
		content: '';
		position: absolute;
		top: -1px;
		left: 0;
		width: 2.5rem;
		height: 2px;
		background: var(--voice);
		box-shadow: 0 0 12px var(--voice);
	}

	.indicators li:not(:first-child)::before {
		left: 1.4rem;
	}

	.indicators h2 {
		margin: 0 0 0.4rem;
		font-family: var(--display);
		font-stretch: 112%;
		font-size: 1.05rem;
		font-weight: 700;
		line-height: 1.25;
	}

	.indicators p {
		margin: 0;
		color: var(--silver);
		font-size: 0.92rem;
		line-height: 1.5;
	}

	/* ======================================================== */
	/* VIDEO                                                    */
	/* ======================================================== */

	.demo {
		padding-top: 6rem !important;
		padding-bottom: 8rem !important;
	}

	.video-frame {
		max-width: 64rem;
		margin: 0 auto;
		aspect-ratio: 16 / 9;
		border-radius: 14px;
		overflow: hidden;
		background: var(--graphite);
		border: 1px solid var(--hairline);
		box-shadow:
			0 40px 90px -40px rgba(0, 0, 0, 0.95),
			0 0 0 1px rgba(255, 255, 255, 0.02) inset;
	}

	.video-frame iframe {
		width: 100%;
		height: 100%;
		border: 0;
		display: block;
	}

	.poster {
		position: relative;
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1.3rem;
		border: 0;
		padding: 0;
		color: var(--moonlight);
		background-color: #070a10;
		background-size: cover;
		background-position: center;
		background-image: radial-gradient(
			55% 60% at 50% 50%,
			rgba(95, 211, 230, 0.16),
			transparent 70%
		);
		cursor: pointer;
		font: inherit;
	}

	.poster:disabled {
		cursor: default;
	}

	.poster-art {
		position: absolute;
		inset: 12% 0;
		opacity: 0.28;
	}

	.play {
		position: relative;
		width: clamp(4rem, 8vw, 5.5rem);
		height: clamp(4rem, 8vw, 5.5rem);
		transition: transform 0.2s;
	}

	.play svg {
		width: 100%;
		height: 100%;
		filter: drop-shadow(0 0 24px rgba(95, 211, 230, 0.55));
	}

	.play circle {
		fill: rgba(8, 14, 20, 0.6);
		stroke: rgba(168, 240, 251, 0.85);
		stroke-width: 1.5;
	}

	.play path {
		fill: #e9fbff;
	}

	.poster:not(:disabled):hover .play {
		transform: scale(1.06);
	}

	.poster-text {
		position: relative;
		padding: 0.6rem 1.2rem;
		border-radius: 10px;
		background: rgba(5, 8, 12, 0.55);
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		text-align: center;
		font-size: 0.95rem;
		color: var(--silver);
	}

	.poster-text strong {
		color: var(--moonlight);
		font-family: var(--display);
		font-stretch: 112%;
		font-size: 1.15rem;
	}

	/* ======================================================== */
	/* BLOQUES EDITORIALES                                      */
	/* ======================================================== */

	.features {
		padding-top: 2rem !important;
		padding-bottom: 4rem !important;
	}

	.feature {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		align-items: center;
		gap: clamp(2.5rem, 6vw, 6rem);
		max-width: 76rem;
		margin: 0 auto;
		padding: clamp(4rem, 8vw, 7rem) 0;
		border-top: 1px solid var(--hairline);
	}

	.feature.flip {
		grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
	}

	.feature.flip .feature-text {
		order: 2;
	}

	.feature.flip .feature-shot {
		order: 1;
	}

	.voice-tag {
		display: block;
		width: 2.75rem;
		height: 3px;
		margin-bottom: 1.6rem;
		border-radius: 3px;
		background: var(--voice);
		box-shadow: 0 0 14px var(--voice);
	}

	.feature h3 {
		margin: 0 0 1.1rem;
		font-family: var(--display);
		font-stretch: 116%;
		font-weight: 700;
		font-size: clamp(1.6rem, 2.6vw, 2.25rem);
		line-height: 1.1;
		letter-spacing: -0.01em;
	}

	.feature-text > p {
		margin: 0 0 1.4rem;
		color: #c3cdd9;
		font-size: 1.03rem;
	}

	.feature ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.85rem;
	}

	.feature li {
		position: relative;
		padding-left: 1.4rem;
		color: var(--silver);
		font-size: 0.97rem;
		line-height: 1.55;
	}

	.feature li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.62em;
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
		border: 1.5px solid var(--voice);
	}

	/* ======================================================== */
	/* DE UN VISTAZO                                            */
	/* ======================================================== */

	.glance {
		padding-top: 6rem !important;
		padding-bottom: 7rem !important;
		background: linear-gradient(180deg, transparent, rgba(95, 211, 230, 0.025) 50%, transparent);
	}

	.glance-grid {
		list-style: none;
		margin: 0 auto;
		padding: 0;
		max-width: 72rem;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--hairline);
		border-left: 1px solid var(--hairline);
	}

	.glance-grid li {
		padding: 2.2rem 2rem 2.4rem;
		border-right: 1px solid var(--hairline);
		border-bottom: 1px solid var(--hairline);
	}

	.glance-icon {
		display: block;
		width: 2.4rem;
		height: 2.4rem;
		margin-bottom: 1.3rem;
		color: #a8e6f1;
		filter: drop-shadow(0 0 10px rgba(95, 211, 230, 0.35));
	}

	.glance h3 {
		margin: 0 0 0.5rem;
		font-family: var(--display);
		font-stretch: 112%;
		font-size: 1.12rem;
		font-weight: 700;
	}

	.glance p {
		margin: 0;
		color: var(--silver);
		font-size: 0.95rem;
		line-height: 1.55;
	}

	/* ======================================================== */
	/* REQUISITOS                                               */
	/* ======================================================== */

	.specs {
		padding-top: 6rem !important;
		padding-bottom: 6rem !important;
	}

	.spec-tables {
		max-width: 64rem;
		margin: 0 auto;
		display: grid;
		gap: 3.5rem;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.98rem;
	}

	caption {
		text-align: left;
		padding-bottom: 0.9rem;
		font-family: var(--display);
		font-stretch: 112%;
		font-size: 1.2rem;
		font-weight: 700;
		color: var(--moonlight);
	}

	th,
	td {
		text-align: left;
		vertical-align: top;
		padding: 1.05rem 1.2rem 1.05rem 0;
		border-top: 1px solid var(--hairline);
	}

	tbody tr:last-child th,
	tbody tr:last-child td {
		border-bottom: 1px solid var(--hairline);
	}

	tbody th {
		font-weight: 600;
		color: var(--moonlight);
		white-space: nowrap;
	}

	td {
		color: #b9c5d3;
	}

	.system th {
		width: 32%;
		color: var(--silver);
		font-weight: 500;
	}

	.system td {
		color: var(--moonlight);
	}

	thead th {
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		color: var(--silver);
		border-top: none;
		padding-top: 0;
	}

	.status {
		white-space: nowrap;
		color: #a8e6f1;
		font-weight: 600;
	}

	.status.single {
		color: #d8dee6;
	}

	/* ======================================================== */
	/* INSTALACIÓN Y CONFIGURACIÓN                              */
	/* ======================================================== */

	.setup {
		padding-top: 6rem !important;
		padding-bottom: 6rem !important;
	}

	/* ======================================================== */
	/* FAQ                                                      */
	/* ======================================================== */

	.faq {
		padding-top: 6rem !important;
		padding-bottom: 7rem !important;
	}

	.faq-list {
		max-width: 52rem;
		margin: 0 auto;
		border-top: 1px solid var(--hairline);
	}

	details {
		border-bottom: 1px solid var(--hairline);
	}

	summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		padding: 1.5rem 0.2rem;
		cursor: pointer;
		list-style: none;
		font-family: var(--display);
		font-stretch: 108%;
		font-size: 1.1rem;
		font-weight: 600;
		line-height: 1.35;
		transition: color 0.2s;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary:hover {
		color: #c4f2fa;
	}

	.plus {
		position: relative;
		flex: none;
		width: 1.1rem;
		height: 1.1rem;
	}

	.plus::before,
	.plus::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		top: 50%;
		height: 1.5px;
		margin-top: -0.75px;
		background: var(--glacier);
		transition: transform 0.25s;
	}

	.plus::after {
		transform: rotate(90deg);
	}

	details[open] .plus::after {
		transform: rotate(0deg);
	}

	.answer {
		padding: 0 3rem 1.6rem 0.2rem;
		color: #b9c5d3;
	}

	.answer p {
		margin: 0 0 0.8rem;
		max-width: 44rem;
	}

	.answer p:last-child {
		margin-bottom: 0;
	}

	/* ======================================================== */
	/* CIERRE                                                   */
	/* ======================================================== */

	.final {
		position: relative;
		isolation: isolate;
		text-align: center;
		padding-top: 7rem !important;
		padding-bottom: 12rem !important;
		border-top: 1px solid var(--hairline);
		background: radial-gradient(45% 60% at 50% 40%, rgba(95, 211, 230, 0.13), transparent 70%);
	}

	.final-lines {
		position: absolute;
		left: 0;
		right: 0;
		bottom: -3rem;
		height: 16rem;
		z-index: -1;
		opacity: 0.3;
		mask-image: linear-gradient(180deg, transparent 0%, black 55%);
		-webkit-mask-image: linear-gradient(180deg, transparent 0%, black 55%);
	}

	.final-logo {
		width: 112px;
		height: 112px;
		margin: 0 auto 2rem;
		filter: drop-shadow(0 0 28px rgba(95, 211, 230, 0.5));
	}

	.final h2 {
		margin: 0 auto 1rem;
		max-width: 20ch;
		font-family: var(--display);
		font-stretch: 122%;
		font-weight: 800;
		font-size: clamp(2rem, 4.4vw, 3.6rem);
		line-height: 1.02;
		letter-spacing: -0.025em;
	}

	.final > p {
		margin: 0 auto 2.4rem;
		max-width: 34rem;
		color: var(--silver);
		font-size: 1.08rem;
	}

	.final .facts {
		margin: 1.4rem auto 0;
		color: #8fa0b4;
		font-size: 0.9rem;
		letter-spacing: 0.03em;
	}

	.legal {
		padding: 3rem clamp(1.25rem, 5vw, 4rem) 3.5rem;
		text-align: center;
		border-top: 1px solid var(--hairline);
		color: var(--silver);
		font-size: 0.95rem;
	}

	.legal p {
		margin: 0 0 1.4rem;
	}

	.legal a:not(.ghost) {
		color: #a8e6f1;
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.back-home {
		margin-bottom: 2rem;
		padding: 0.7rem 1.4rem;
		font-size: 0.92rem;
	}

	.fine {
		font-size: 0.8rem;
		color: #6f7d8f;
		margin: 0 0 0.4rem !important;
	}

	/* ======================================================== */
	/* PANTALLAS MEDIANAS                                       */
	/* ======================================================== */

	@media (max-width: 1100px) {
		.anchors {
			gap: 1.1rem;
		}
	}

	@media (max-width: 900px) {
		.product {
			--bar-height: 6.4rem;
		}

		.bar-inner {
			flex-wrap: wrap;
			height: auto;
			gap: 0.4rem 1rem;
			padding-top: 0.65rem;
			padding-bottom: 0;
		}

		.portfolio-link {
			margin-left: auto;
		}

		/* The language link stays next to the portfolio button */
		.lang-link {
			margin-left: auto;
		}

		.lang-link + .portfolio-link {
			margin-left: 0;
		}

		/* The section links move to a second, scrollable row */
		.anchors {
			order: 4;
			flex-basis: 100%;
			margin-left: 0;
			gap: 1.4rem;
			overflow-x: auto;
			scrollbar-width: none;
			padding: 0.35rem 0 0.55rem;
		}

		.anchors::-webkit-scrollbar {
			display: none;
		}

		.anchors a {
			white-space: nowrap;
		}

		.indicators {
			grid-template-columns: repeat(2, 1fr);
			row-gap: 2rem;
		}

		.indicators li:nth-child(3) {
			border-left: none;
			padding-left: 0;
		}

		.indicators li:nth-child(3)::before {
			left: 0;
		}

		.feature,
		.feature.flip {
			grid-template-columns: 1fr;
			gap: 2.75rem;
		}

		.feature .feature-text,
		.feature.flip .feature-text {
			order: 1;
		}

		.feature .feature-shot,
		.feature.flip .feature-shot {
			order: 2;
		}

		.glance-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	/* ======================================================== */
	/* TELÉFONOS                                                */
	/* ======================================================== */

	@media (max-width: 600px) {
		.brand {
			font-size: 0.82rem;
			letter-spacing: 0.1em;
		}

		.brand img {
			width: 26px;
			height: 26px;
		}

		/* Logo and "Portfolio" share the first row */
		.bar-inner {
			flex-wrap: wrap;
		}

		.brand {
			min-width: 0;
			flex-shrink: 1;
		}

		.portfolio-link {
			padding: 0.32rem 0.8rem;
			font-size: 0.74rem;
			flex-shrink: 0;
		}

		.portfolio-link .label-long {
			display: none;
		}

		.portfolio-link .label-short {
			display: inline;
		}

		.lang-link {
			font-size: 0.74rem;
		}

		.lang-link .label-long {
			display: none;
		}

		.lang-link .label-short {
			display: inline;
		}

		.hero h1 {
			font-stretch: 112%;
			text-wrap: pretty; /* keeps “four-voice” together on narrow screens */
		}

		.actions {
			flex-direction: column;
			align-items: stretch;
		}

		.indicators {
			grid-template-columns: 1fr;
		}

		.indicators li,
		.indicators li:first-child {
			border-left: none;
			padding-left: 0;
		}

		.indicators li::before,
		.indicators li:not(:first-child)::before {
			left: 0;
		}

		.glance-grid {
			grid-template-columns: 1fr;
		}

		.glance-grid li {
			padding: 1.8rem 1.4rem;
		}

		/* Tables become stacked rows */
		.daws thead {
			display: none;
		}

		.daws tr,
		.daws th,
		.daws td {
			display: block;
		}

		.daws tbody tr {
			border-top: 1px solid var(--hairline);
			padding: 1rem 0;
		}

		.daws th,
		.daws td {
			border: none;
			padding: 0.15rem 0;
		}

		.daws tbody tr:last-child th,
		.daws tbody tr:last-child td {
			border: none;
		}

		.daws tbody tr:last-child {
			border-bottom: 1px solid var(--hairline);
		}

		.system th {
			width: 40%;
			white-space: normal;
		}

		.answer {
			padding-right: 0.5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.buy,
		.ghost,
		.portfolio-link,
		.play,
		.plus::before,
		.plus::after {
			transition: none;
		}
	}
</style>
