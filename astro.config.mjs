// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://rovenangger.vercel.app',
	vite: {
		css: {
			transformer: 'lightningcss',
			lightningcss: {
				targets: {
					safari: 15 << 16,
					chrome: 110 << 16,
				},
			},
		},
		build: {
			cssMinify: false,
		},
	},
});
