import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { playwright } from '@vitest/browser-playwright';
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	publicDir: 'static',
	plugins: [tailwindcss(), svelte()],
	resolve: {
		alias: {
			'#lib': resolve(import.meta.dirname, 'src/lib'),
			'$app/paths': resolve(import.meta.dirname, 'src/lib/test-fixtures/app-paths.ts')
		}
	},
	test: {
		include: ['src/**/*.browser.test.ts'],
		/* One file at a time: user-event can't reach elements in another file's hidden iframe. */
		fileParallelism: false,
		browser: {
			enabled: true,
			headless: true,
			provider: playwright(),
			instances: [{ browser: 'chromium' }]
		}
	}
});
