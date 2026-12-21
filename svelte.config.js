import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),

	kit: {
		adapter: adapter(),

		// ============================================================
		// PRERENDER
		// ============================================================
		// '*' genera todas las páginas del sitio durante el build.
		prerender: {
			entries: ['*']
		}
	}
};

export default config;