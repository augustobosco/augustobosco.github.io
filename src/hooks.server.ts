import type { Handle } from '@sveltejs/kit';
import { idiomaDe } from '$lib/idioma';

// Pone el idioma de cada página en la etiqueta <html> (lang="en" o lang="es"):
// en src/app.html dice lang="%lang%" y acá se reemplaza al generar cada página.
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', idiomaDe(event.url.pathname))
	});
