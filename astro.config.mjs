// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The current website has this page. Its form now lives in Contact.
	redirects: { '/appointment': '/contact/#contact' },
});
