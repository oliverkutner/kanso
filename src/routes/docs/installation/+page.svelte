<script lang="ts">
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';

	const tocItems = [
		{ id: 'dependencies', label: 'Dependencies' },
		{ id: 'stylesheet', label: 'Stylesheet' },
		{ id: 'csp', label: 'CSP Tag' },
		{ id: 'components', label: 'CLI & Registry' },
		{ id: 'skill', label: 'Agent Skill' }
	];

	const installCmd = `pnpm add @ui-sdk/core @ui-sdk/svelte @lucide/svelte @fontsource-variable/geist-mono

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

	const cliCmd = `# Initialize tokens, types, utils, and .agents/skills/kanso/SKILL.md
node bin/kanso.mjs init

# Add components (auto-resolves cross-component CSS dependencies)
node bin/kanso.mjs add button dialog alert-dialog badge

# Or pull from a deployed Kanso registry
node bin/kanso.mjs add button dialog --registry https://your-kanso-site.vercel.app`;

	const skillCmd = `# Give any coding agent Kanso's ~380-token contract
mkdir -p .agents/skills/kanso
curl -fsSL /skill.md -o .agents/skills/kanso/SKILL.md`;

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
			<div class="flex items-center justify-between gap-4">
				<h1 class="text-3xl font-semibold tracking-tight">Installation</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					prev={{ label: 'Components', route: '/docs/components' }}
					next={{ label: 'Theming', route: '/docs/theming' }}
				/>
			</div>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Set up Kanso in a SvelteKit 3 + Svelte 5 + Tailwind CSS v4 project.
			</p>
		</header>

		<section id="dependencies" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">1. Install core dependencies</h2>
			<CodeBlock title="terminal" code={installCmd} />
		</section>

		<section id="stylesheet" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">2. Configure src/routes/layout.css</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Always import <code>@ui-sdk/core/layer.css</code> on line 1 above Tailwind so the cascade
				order stays <code>ui-sdk &lt; components &lt; utilities</code>.
			</p>
			<CodeBlock title="src/routes/layout.css" code={layoutCss} />
		</section>

		<section id="csp" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">
				3. Add strict CSP meta tag in src/app.html
			</h2>
			<CodeBlock title="src/app.html" code={cspTag} />
		</section>

		<section id="components" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">4. Add components with the CLI</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Each component directory holds a colocated <code>.css</code> file and <code>index.ts</code>.
				Use the zero-dependency CLI (or fetch directly from <code>/registry.json</code> and
				<code>/r/&lt;slug&gt;.json</code>):
			</p>
			<CodeBlock title="terminal" code={cliCmd} />
			<CodeBlock title="+page.svelte" code={importSnippet} />
		</section>

		<section id="skill" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">5. Install the Coding-Agent Skill</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Drop Kanso's <code>SKILL.md</code> into your repo so AI agents use
				<code>data-variant</code> / <code>data-size</code> and never hallucinate <code>cn()</code>
				or wrapper props. Full reference is also served at <code>/llms-full.txt</code>.
			</p>
			<CodeBlock title="terminal" code={skillCmd} />
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
