<script lang="ts">
	import CodeBlock from '#lib/docs/CodeBlock.svelte';

	const installCmd = `pnpm add @ui-sdk/core @ui-sdk/svelte @lucide/svelte
pnpm add @fontsource-variable/geist @fontsource-variable/geist-mono

# Optional: schema-first client forms & charts
pnpm add @formisch/svelte valibot layerchart`;

	const layoutCss = `@import '@ui-sdk/core/layer.css';
@import 'tailwindcss';

@custom-variant dark (&:where(.dark, .dark *, [data-theme='dark'], [data-theme='dark'] *));

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --radius: 0px;
}`;

	const cspTag = `<meta property="csp-nonce" />`;

	const importSnippet = `import { Button } from '#lib/components/ui/button/index.js';
import * as Dialog from '#lib/components/ui/dialog/index.js';`;
</script>

<svelte:head>
	<title>Installation — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,48rem)_180px] xl:justify-between">
	<article class="flex min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-2">
			<h1 class="text-3xl font-semibold tracking-tight">Installation</h1>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Set up Kanso in a SvelteKit 3 + Svelte 5 + Tailwind CSS v4 project.
			</p>
		</header>

		<section id="dependencies" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">1. Install core dependencies</h2>
			<CodeBlock code={installCmd} />
		</section>

		<section id="stylesheet" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">2. Configure src/routes/layout.css</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Always import <code class="font-mono text-foreground">@ui-sdk/core/layer.css</code> on line
				1 above Tailwind so the cascade order stays
				<code class="font-mono text-foreground">ui-sdk &lt; components &lt; utilities</code>.
			</p>
			<CodeBlock code={layoutCss} />
		</section>

		<section id="csp" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">
				3. Add strict CSP meta tag in src/app.html
			</h2>
			<CodeBlock code={cspTag} />
		</section>

		<section id="components" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">
				4. Copy components into src/lib/components/ui/
			</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Each component directory holds a colocated <code class="font-mono text-foreground">
					.css
				</code>
				file and <code class="font-mono text-foreground">index.ts</code>. Import via SvelteKit 3
				subpath imports:
			</p>
			<CodeBlock code={importSnippet} />
		</section>
	</article>

	<aside aria-label="On this page" class="hidden xl:sticky xl:top-24 xl:block xl:self-start">
		<p class="pb-2.5 text-xs font-medium text-muted-foreground">On This Page</p>
		<nav class="flex flex-col gap-2 text-[13px] text-muted-foreground">
			<a href="#dependencies" class="transition-colors hover:text-foreground">Dependencies</a>
			<a href="#stylesheet" class="transition-colors hover:text-foreground">Stylesheet</a>
			<a href="#csp" class="transition-colors hover:text-foreground">CSP Tag</a>
			<a href="#components" class="transition-colors hover:text-foreground">Components</a>
		</nav>
	</aside>
</div>
