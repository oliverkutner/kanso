<script module lang="ts">
	export const meta = {
		title: 'Links with Descriptions',
		description:
			'A two-column panel of described links, the usual product or docs menu. The indicator bar slides under the open trigger.'
	};
</script>

<script lang="ts">
	import { resolve } from '$app/paths';
	import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';

	const guides = [
		{ href: resolve('/docs/installation'), title: 'Installation', text: 'Add Kanso with the CLI.' },
		{ href: resolve('/docs/theming'), title: 'Theming', text: 'Tokens, radius and dark mode.' },
		{ href: resolve('/docs/agents'), title: 'AI & Agents', text: 'Skills, llms.txt and WebMCP.' },
		{ href: resolve('/docs/benchmarks'), title: 'Benchmarks', text: 'Build size and runtime cost.' }
	];
</script>

<NavigationMenu.Root aria-label="Docs navigation">
	<NavigationMenu.List>
		<NavigationMenu.Item value="guides">
			<NavigationMenu.Trigger>Guides</NavigationMenu.Trigger>
			<NavigationMenu.Content class="grid w-[28rem] max-w-[calc(100vw-2rem)] gap-1 sm:grid-cols-2">
				{#each guides as guide (guide.href)}
					<NavigationMenu.Link
						href={guide.href}
						class="flex h-auto flex-col items-start gap-0.5 py-2"
					>
						<span class="text-sm font-medium">{guide.title}</span>
						<span class="text-xs text-muted-foreground">{guide.text}</span>
					</NavigationMenu.Link>
				{/each}
			</NavigationMenu.Content>
		</NavigationMenu.Item>
		<NavigationMenu.Item value="components">
			<NavigationMenu.Link href={resolve('/docs/components')}>Components</NavigationMenu.Link>
		</NavigationMenu.Item>
	</NavigationMenu.List>
	<NavigationMenu.Indicator />
	<NavigationMenu.Viewport />
</NavigationMenu.Root>
