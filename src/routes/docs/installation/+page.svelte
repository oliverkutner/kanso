<script lang="ts">
	import { onMount } from 'svelte';
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';

	const tocItems = [
		{ id: 'dependencies', label: 'Dependencies' },
		{ id: 'stylesheet', label: 'Stylesheet' },
		{ id: 'components', label: 'Add components' },
		{ id: 'skill', label: 'Agent skill' },
		{ id: 'csp', label: 'Content Security Policy' }
	];

	const installCmd = `pnpm add @ui-sdk/core @ui-sdk/svelte @lucide/svelte @fontsource-variable/inter @fontsource-variable/geist-mono

# Optional: validated forms and charts
pnpm add @formisch/svelte valibot layerchart`;

	const layoutCss = `@import '@ui-sdk/core/layer.css';
@import 'tailwindcss';

@custom-variant dark (&:where(.dark, .dark *, [data-theme='dark'], [data-theme='dark'] *));

:root {
  color-scheme: light dark;
  --radius: 0px;
}

/* Each color once, for both modes. kanso init copies the full set (see Theming). */
:root, .light, .dark, [data-theme] {
  --background: light-dark(oklch(1 0 0), oklch(0.155 0 0));
  --foreground: light-dark(oklch(0.145 0 0), oklch(0.97 0 0));
}`;

	const cspTag = `<meta property="csp-nonce" />`;

	const cliCmd = `# The CLI isn't on npm yet. Clone Kanso once and alias it:
git clone https://github.com/oliverkutner/kanso ~/kanso
alias kanso="node ~/kanso/bin/kanso.mjs"

# In your project: tokens, types, utils and the agent skill
kanso init

# Add components. Shared CSS (dialog → alert-dialog) comes along.
kanso add button dialog alert-dialog badge`;

	let origin = $state('https://your-kanso-site');
	onMount(() => (origin = location.origin));

	const skillCmd = $derived(`mkdir -p .agents/skills/kanso
curl -fsSL ${origin}/skill.md -o .agents/skills/kanso/SKILL.md`);

	const importSnippet = `import { Button } from '#lib/components/ui/button/index.js';
import * as Dialog from '#lib/components/ui/dialog/index.js';`;

	const pageMarkdown = `# Installation — Kanso UI

## Dependencies
\`\`\`bash
${installCmd}
\`\`\`

## CSS Layer Order
\`\`\`css
${layoutCss}
\`\`\`

## Usage
\`\`\`ts
${importSnippet}
\`\`\``;
</script>

<svelte:head>
	<title>Installation — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
				<h1 class="text-3xl font-semibold tracking-tight">Installation</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					prev={{ label: 'Introduction', route: '/docs' }}
					next={{ label: 'Theming', route: '/docs/theming' }}
				/>
			</div>
			<p class="text-base leading-relaxed text-muted-foreground">
				Add Kanso to a SvelteKit 3 project that already uses Svelte 5 and Tailwind CSS v4. Takes
				about five minutes.
			</p>
		</header>

		<section id="dependencies" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">1. Install dependencies</h2>
			<CodeBlock title="terminal" code={installCmd} />
		</section>

		<section id="stylesheet" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">2. Set up src/routes/layout.css</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Import <code>@ui-sdk/core/layer.css</code> on the first line, above Tailwind. That keeps the
				cascade order <code>ui-sdk &lt; components &lt; utilities</code>, which is what lets a
				Tailwind class override any component style.
			</p>
			<CodeBlock title="src/routes/layout.css" code={layoutCss} />
		</section>

		<section id="components" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">3. Add components</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Each component lands in <code>src/lib/components/ui/&lt;name&gt;/</code> as an
				<code>index.ts</code> plus its CSS. The same files are served as JSON at
				<code>/r/&lt;name&gt;.json</code> if you'd rather fetch them.
			</p>
			<CodeBlock title="terminal" code={cliCmd} />
			<CodeBlock title="+page.svelte" code={importSnippet} />
		</section>

		<section id="skill" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">4. Give your coding agent the skill</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				<code>SKILL.md</code> is a short contract, about 1,300 tokens, that tells agents to use
				<code>data-variant</code> / <code>data-size</code> instead of shadcn-style props and
				<code>cn()</code>. <code>kanso init</code> already adds it; this is the manual way. The full
				reference is at <code>/llms-full.txt</code>.
			</p>
			<CodeBlock title="terminal" code={skillCmd} />
		</section>

		<section id="csp" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Optional: Content Security Policy</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Only if your site sends a CSP without <code>'unsafe-inline'</code> styles. Add this tag to
				<code>src/app.html</code> so ui-sdk can load its CSS as constructed style sheets.
			</p>
			<CodeBlock title="src/app.html" code={cspTag} />
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
