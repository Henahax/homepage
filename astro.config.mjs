// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import node from '@astrojs/node'
import svelte from '@astrojs/svelte'

// https://astro.build/config
export default defineConfig({
	server: {
		open: true
	},
	vite: {
		server: {
			strictPort: true
		},
		resolve: {
			alias: {
				'@': new URL('./src', import.meta.url).pathname
			}
		},
		plugins: [tailwindcss()]
	},

	adapter: node({
		mode: 'standalone'
	}),

	integrations: [svelte()]
})
