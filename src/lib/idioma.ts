// ============================================================
// IDIOMAS DEL SITIO
// ============================================================
// El sitio está en inglés en las direcciones de siempre (/about/, /media/...)
// y en español en las mismas direcciones con /es adelante (/es/about/, /es/media/...).
// Cada página tiene sus textos en los dos idiomas, arriba de todo, en "textos".

export type Idioma = 'en' | 'es';

/** El idioma de una dirección: 'es' si empieza con /es, si no 'en'. */
export function idiomaDe(ruta: string): Idioma {
	return /^\/es(\/|$)/.test(ruta) ? 'es' : 'en';
}

/** La misma página en el idioma pedido: enIdioma('/about/', 'es') da '/es/about/'. */
export function enIdioma(ruta: string, idioma: Idioma): string {
	const ingles = ruta.replace(/^\/es(?=\/|$)/, '') || '/';
	if (idioma === 'en') return ingles;
	return ingles === '/' ? '/es/' : `/es${ingles}`;
}
