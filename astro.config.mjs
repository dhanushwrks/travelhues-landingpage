// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * Origin used for canonical and Open Graph URLs.
 * Set PUBLIC_SITE_URL (https, no trailing slash) to this landing page's domain.
 * On Vercel, the production hostname is used when that variable is absent.
 * The last fallback is the existing TravelHues web app, not necessarily this site.
 */
const site =
	process.env.PUBLIC_SITE_URL ||
	(process.env.VERCEL_PROJECT_PRODUCTION_URL
		? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
		: 'https://travelhues.vercel.app');

export default defineConfig({
	site,
	vite: {
		plugins: [tailwindcss()],
	},
});
