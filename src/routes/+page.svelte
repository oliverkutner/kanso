<script lang="ts">
	import { resolve } from '$app/paths';
	import { COMPONENTS } from '#lib/docs/registry.js';
	import ComparisonSection from '#lib/docs/ComparisonSection.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import * as Switch from '#lib/components/ui/switch/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
</script>

<main class="mx-auto flex max-w-[1440px] flex-col gap-12 px-6 py-12">
	<section class="flex flex-col gap-5 border-b border-border pb-10">
		<div class="flex flex-wrap items-center gap-2">
			<Badge variant="outline">Svelte 5 + SvelteKit 3</Badge>
			<Badge variant="soft">Tailwind v4</Badge>
			<Badge variant="dash">Zero tailwind-merge</Badge>
		</div>
		<h1 class="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
			The leanest, CSS-first, AI-ready UI library for Svelte.
		</h1>
		<p class="max-w-2xl text-base leading-relaxed text-muted-foreground">
			Kanso pairs @ui-sdk/svelte's accessible, agent-ready primitives with daisyUI-simple @layer
			components CSS and shadcn-svelte code ownership. Zero corner radius by default.
		</p>
		<div class="flex flex-wrap gap-3 pt-1">
			<Button data-variant="primary">
				{#snippet render({ props })}
					<a {...props} href={resolve('/docs')}>Read the Docs</a>
				{/snippet}
			</Button>
			<Button data-variant="outline">
				{#snippet render({ props })}
					<a {...props} href={resolve('/docs/components/[slug]', { slug: 'button' })}>
						Explore {COMPONENTS.length} Components
					</a>
				{/snippet}
			</Button>
			<Button data-variant="ghost">
				{#snippet render({ props })}
					<a {...props} href={resolve('/docs/agents')}>
						<span>Try Agent Runner</span>
						<ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
					</a>
				{/snippet}
			</Button>
		</div>
	</section>

	<section class="grid gap-6 lg:grid-cols-3">
		<Card.Root>
			<Card.Header>
				<Card.Title>Zero-Wrapper Actions</Card.Title>
				<Card.Description>Direct @ui-sdk/svelte/button + data-variant styling.</Card.Description>
			</Card.Header>
			<Card.Content>
				<div class="flex flex-wrap gap-2">
					<Button data-variant="primary" data-size="sm">Primary</Button>
					<Button data-variant="outline" data-size="sm">Outline</Button>
					<Button data-variant="dash" data-size="sm">Dash</Button>
					<Button data-variant="destructive" data-size="sm">Destructive</Button>
				</div>
				<div class="flex flex-wrap gap-2 pt-2">
					<Dialog.Root>
						<Dialog.Trigger data-size="sm">Dialog</Dialog.Trigger>
						<Dialog.Backdrop />
						<Dialog.Content>
							<div class="flex flex-col gap-1.5">
								<Dialog.Title>Top-Layer Dialog</Dialog.Title>
								<Dialog.Description>Centered, fit-content height, zero portals.</Dialog.Description>
							</div>
							<Field.Root>
								<Field.Label>Registry URL</Field.Label>
								<Input defaultValue="https://kanso.dev/llms.txt" readonly />
							</Field.Root>
							<div class="flex justify-end gap-2">
								<Dialog.Close data-variant="primary">Done</Dialog.Close>
							</div>
						</Dialog.Content>
					</Dialog.Root>

					<AlertDialog.Root>
						<AlertDialog.Trigger data-variant="destructive" data-size="sm">
							Confirm
						</AlertDialog.Trigger>
						<AlertDialog.Backdrop />
						<AlertDialog.Content>
							<div class="flex flex-col gap-1.5">
								<AlertDialog.Title>Delete workspace permanently?</AlertDialog.Title>
								<AlertDialog.Description>
									Protected by data-agent-confirm so agents must ask first.
								</AlertDialog.Description>
							</div>
							<div class="flex justify-end gap-2">
								<AlertDialog.Close>Cancel</AlertDialog.Close>
								<AlertDialog.Close
									value="confirm"
									data-variant="destructive"
									data-agent-confirm="Permanently deletes the workspace"
								>
									Delete forever
								</AlertDialog.Close>
							</div>
						</AlertDialog.Content>
					</AlertDialog.Root>

					<Button
						data-variant="outline"
						data-size="sm"
						onclick={() =>
							Toast.toast.success('Zero-bloat CSS', {
								description: 'Only imported components ship CSS.'
							})}
					>
						Toast
					</Button>
				</div>
			</Card.Content>
		</Card.Root>

		<Card.Root>
			<Card.Header>
				<Card.Title>Preferences & Controls</Card.Title>
				<Card.Description>
					Flip 0px / 4px / 8px in the header to watch geometry adapt.
				</Card.Description>
			</Card.Header>
			<Card.Content>
				<div class="flex flex-col gap-3">
					<label class="inline-flex items-center justify-between text-sm">
						<span>Agent WebMCP Bridge</span>
						<Switch.Root defaultChecked><Switch.Thumb /></Switch.Root>
					</label>
					<Tabs.Root defaultValue="css">
						<Tabs.List aria-label="Architecture" data-variant="underline">
							<Tabs.Tab value="css">CSS</Tabs.Tab>
							<Tabs.Tab value="svelte">Svelte 5</Tabs.Tab>
							<Tabs.Indicator />
						</Tabs.List>
						<Tabs.Panel value="css" class="text-xs text-muted-foreground">
							@layer components overridden cleanly by Tailwind utilities.
						</Tabs.Panel>
						<Tabs.Panel value="svelte" class="text-xs text-muted-foreground">
							Runes, Snippets, #lib imports, and Formisch + Valibot.
						</Tabs.Panel>
					</Tabs.Root>
				</div>
			</Card.Content>
		</Card.Root>

		<Card.Root>
			<Card.Header>
				<Card.Title>Architecture Stack</Card.Title>
				<Card.Description>Built for speed and low AI token cost.</Card.Description>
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
								Tailwind v4 CSS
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
								{COMPONENTS.length} ready
							</Table.Cell>
						</Table.Row>
					</Table.Body>
				</Table.Root>
			</Card.Content>
		</Card.Root>
	</section>

	<ComparisonSection />
</main>
