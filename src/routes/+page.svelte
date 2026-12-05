<script lang="ts">
	import { resolve } from '$app/paths';
	import { COMPONENTS } from '#lib/docs/registry.js';
	import AppShellShowcase from '#lib/docs/AppShellShowcase.svelte';
	import ComparisonSection from '#lib/docs/ComparisonSection.svelte';
	import { copyToClipboard } from '#lib/utils.js';
	import * as Accordion from '#lib/components/ui/accordion/index.js';
	import RadiusPicker from '#lib/docs/RadiusPicker.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import * as Switch from '#lib/components/ui/switch/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import CheckIcon from '@lucide/svelte/icons/check';
	import CopyIcon from '@lucide/svelte/icons/copy';

	/* The one line to hand a coding agent. The origin is filled in at copy time (the page is prerendered). */
	const promptPath = '/llms.txt';
	let copied = $state(false);

	async function copyPrompt() {
		const prompt = `Read ${location.origin}${promptPath} before you write any UI, then build it with Kanso components.`;
		if (await copyToClipboard(prompt)) {
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} else {
			Toast.toast.error('Could not copy', { description: prompt });
		}
	}

	const faq = [
		{
			q: 'Is it accessible?',
			a: 'Behavior comes from @ui-sdk/svelte, which follows the WAI-ARIA patterns: focus management, roving tab stops, labelled overlays. Each component page lists its keyboard support.'
		},
		{
			q: 'Do I need Tailwind?',
			a: 'Component styles are plain CSS in @layer components, driven by CSS variables. Tailwind v4 supplies the theme tokens and is how you override a part: a utility class always wins over the component layer.'
		},
		{
			q: 'Why data-variant instead of a variant prop?',
			a: 'Every value is typed against one contract, so a wrong guess fails the type check. CSS selects on the attribute, so nothing merges class strings at runtime.'
		},
		{
			q: 'How do I update a component I copied?',
			a: 'The files are yours to edit. To take a newer version, run kanso add <name> --overwrite and review the diff.'
		},
		{
			q: 'Is it ready for production?',
			a: 'Kanso is young, and @ui-sdk/svelte is still in beta. Pin versions, and read the changelog before upgrading.'
		}
	];
</script>

<div class="px-page pt-page pb-page mx-auto flex max-w-6xl flex-col gap-16 sm:gap-20">
	<section class="flex flex-col gap-6">
		<a
			href={resolve('/docs/components/[slug]', { slug: 'sidebar' })}
			class="group inline-flex w-fit items-center gap-2 rounded-full border border-border py-1 pr-3 pl-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
		>
			<Badge>New</Badge>
			<span>Sidebar: icon rail on desktop, drawer on phones</span>
			<ArrowRightIcon
				class="h-3 w-3 transition-transform group-hover:translate-x-0.5"
				aria-hidden="true"
			/>
		</a>
		<h1 class="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
			Svelte components your coding agent gets right the first time.
		</h1>
		<p class="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground">
			Copy-in components built on @ui-sdk/svelte's accessible behavior and styled with plain CSS
			layers. One typed API for every style choice, <code>data-variant</code> and
			<code>data-size</code>, so a wrong guess fails the type check instead of shipping unstyled.
		</p>
		<div class="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
			<Button href={resolve('/docs/installation')} data-size="lg">Get started</Button>
			<Button href={resolve('/docs/components')} data-variant="outline" data-size="lg">
				Browse {COMPONENTS.length} components
			</Button>
			<Button href={resolve('/docs/agents')} data-variant="ghost" data-size="lg">
				<span>Watch an agent fill a form</span>
				<ArrowRightIcon aria-hidden="true" />
			</Button>
		</div>
		<div
			class="flex max-w-xl items-center gap-2 rounded-md border border-border bg-muted/50 py-1 pr-1 pl-3"
		>
			<code
				class="min-w-0 flex-1 truncate bg-transparent p-0 font-mono text-xs text-muted-foreground"
			>
				Read {promptPath} before you write any UI.
			</code>
			<Button
				data-variant="ghost"
				data-size="sm"
				onclick={copyPrompt}
				aria-label={copied ? 'Prompt copied' : 'Copy prompt for your agent'}
			>
				{#if copied}<CheckIcon aria-hidden="true" />{:else}<CopyIcon aria-hidden="true" />{/if}
				<span>{copied ? 'Copied' : 'Copy prompt'}</span>
			</Button>
		</div>
		<p class="text-xs text-muted-foreground">
			Svelte 5 · SvelteKit · Tailwind CSS v4 · No tailwind-merge
		</p>
	</section>

	<section aria-labelledby="shell-heading" class="flex flex-col gap-6">
		<div class="flex flex-col gap-2">
			<h2 id="shell-heading" class="text-2xl font-semibold tracking-tight">
				An app shell from a dozen parts.
			</h2>
			<p class="max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground">
				Sidebar, Card, Badge and Table, composed the way your app would. Collapse the sidebar to its
				icon rail, or open this page on a phone to get a drawer.
			</p>
			<div class="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm">
				<a
					href={resolve('/docs/components/[slug]', { slug: 'sidebar' })}
					class="inline-flex items-center gap-1 underline-offset-4 hover:underline"
				>
					Sidebar docs <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
				</a>
				<a
					href={resolve('/blocks')}
					class="inline-flex items-center gap-1 underline-offset-4 hover:underline"
				>
					Full blocks <ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
				</a>
			</div>
		</div>
		<AppShellShowcase />
	</section>

	<section aria-labelledby="parts-heading" class="flex flex-col gap-6">
		<div class="flex flex-col gap-2">
			<h2 id="parts-heading" class="text-2xl font-semibold tracking-tight">
				Two attributes style everything.
			</h2>
			<p class="max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground">
				<code>data-variant</code> and <code>data-size</code> work the same on buttons, overlay triggers,
				badges and cards. Try them here.
			</p>
		</div>

		<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
			<Card.Root>
				<Card.Header>
					<Card.Title>Buttons and overlays</Card.Title>
					<Card.Description>The same two attributes style every one of them.</Card.Description>
				</Card.Header>
				<Card.Content>
					<div class="flex flex-wrap gap-2">
						<Button data-size="sm">Default</Button>
						<Button data-variant="outline" data-size="sm">Outline</Button>
						<Button data-variant="secondary" data-size="sm">Secondary</Button>
						<Button data-variant="destructive" data-size="sm">Destructive</Button>
					</div>
					<div class="flex flex-wrap gap-2 pt-2">
						<Dialog.Root>
							<Dialog.Trigger data-variant="outline" data-size="sm">Dialog</Dialog.Trigger>
							<Dialog.Backdrop />
							<Dialog.Content>
								<div class="flex flex-col gap-1.5">
									<Dialog.Title>Agent instructions</Dialog.Title>
									<Dialog.Description>
										Point your coding agent at this file before it writes any UI.
									</Dialog.Description>
								</div>
								<Field.Root>
									<Field.Label>Contract URL</Field.Label>
									<Input.Root defaultValue="/llms.txt" readonly />
								</Field.Root>
								<div class="flex justify-end gap-2">
									<Dialog.Close data-variant="default">Done</Dialog.Close>
								</div>
							</Dialog.Content>
						</Dialog.Root>

						<AlertDialog.Root>
							<AlertDialog.Trigger data-variant="destructive" data-size="sm">
								Delete…
							</AlertDialog.Trigger>
							<AlertDialog.Backdrop />
							<AlertDialog.Content>
								<div class="flex flex-col gap-1.5">
									<AlertDialog.Title>Delete this workspace?</AlertDialog.Title>
									<AlertDialog.Description>
										This can't be undone. An AI agent on this page has to ask you before it can
										press Delete.
									</AlertDialog.Description>
								</div>
								<div class="flex justify-end gap-2">
									<AlertDialog.Close data-variant="outline">Cancel</AlertDialog.Close>
									<AlertDialog.Close
										value="confirm"
										data-variant="destructive"
										data-agent-confirm="Permanently deletes the workspace"
									>
										Delete workspace
									</AlertDialog.Close>
								</div>
							</AlertDialog.Content>
						</AlertDialog.Root>

						<Button
							data-variant="outline"
							data-size="sm"
							onclick={() =>
								Toast.toast.success('Changes saved', {
									description: 'Only the components you import add CSS to your bundle.'
								})}
						>
							Toast
						</Button>
					</div>
				</Card.Content>
			</Card.Root>

			<Card.Root>
				<Card.Header>
					<Card.Title>Corner radius</Card.Title>
					<Card.Description>Square by default. One token rounds the whole system.</Card.Description>
				</Card.Header>
				<Card.Content>
					<div class="flex flex-col gap-5">
						<RadiusPicker />
						<label class="inline-flex items-center justify-between text-sm">
							<span>Email notifications</span>
							<Switch.Root defaultChecked><Switch.Thumb /></Switch.Root>
						</label>
						<Tabs.Root defaultValue="css">
							<Tabs.List aria-label="How it's styled" data-variant="underline">
								<Tabs.Tab value="css">CSS</Tabs.Tab>
								<Tabs.Tab value="svelte">Svelte 5</Tabs.Tab>
								<Tabs.Indicator />
							</Tabs.List>
							<Tabs.Panel value="css" class="text-xs text-muted-foreground">
								Component styles sit in <code>@layer components</code>, so a Tailwind class always
								wins.
							</Tabs.Panel>
							<Tabs.Panel value="svelte" class="text-xs text-muted-foreground">
								Runes, snippets and <code>bind:</code> work as-is. No wrapper components.
							</Tabs.Panel>
						</Tabs.Root>
					</div>
				</Card.Content>
			</Card.Root>

			<Card.Root class="md:col-span-2 lg:col-span-1">
				<Card.Header>
					<Card.Title>What's inside</Card.Title>
					<Card.Description>
						Kanso adds styles and conventions. The rest is borrowed.
					</Card.Description>
				</Card.Header>
				<Card.Content>
					<Table.Root>
						<Table.Body>
							<Table.Row>
								<Table.Cell class="font-medium">Behavior</Table.Cell>
								<Table.Cell class="font-mono text-xs text-muted-foreground">
									@ui-sdk/svelte
								</Table.Cell>
							</Table.Row>
							<Table.Row>
								<Table.Cell class="font-medium">Styling</Table.Cell>
								<Table.Cell class="font-mono text-xs text-muted-foreground">
									Tailwind CSS v4
								</Table.Cell>
							</Table.Row>
							<Table.Row>
								<Table.Cell class="font-medium">Forms</Table.Cell>
								<Table.Cell class="font-mono text-xs text-muted-foreground">
									Formisch + Valibot
								</Table.Cell>
							</Table.Row>
							<Table.Row>
								<Table.Cell class="font-medium">Components</Table.Cell>
								<Table.Cell class="font-mono text-xs text-muted-foreground">
									{COMPONENTS.length}
								</Table.Cell>
							</Table.Row>
						</Table.Body>
					</Table.Root>
				</Card.Content>
			</Card.Root>
		</div>
	</section>

	<ComparisonSection />

	<section aria-labelledby="faq-heading" class="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
		<div class="flex flex-col gap-2">
			<h2 id="faq-heading" class="text-2xl font-semibold tracking-tight">The fine print.</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				What people ask before they copy the first file.
			</p>
		</div>
		<Accordion.Root aria-label="Frequently asked questions">
			{#each faq as item (item.q)}
				<Accordion.Item value={item.q}>
					<Accordion.Header>
						<Accordion.Trigger>{item.q}</Accordion.Trigger>
					</Accordion.Header>
					<Accordion.Panel>{item.a}</Accordion.Panel>
				</Accordion.Item>
			{/each}
		</Accordion.Root>
	</section>
</div>
