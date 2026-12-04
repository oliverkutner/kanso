<script lang="ts">
	import { resolve } from '$app/paths';
	import { COMPONENTS } from '#lib/docs/registry.js';
	import ComparisonSection from '#lib/docs/ComparisonSection.svelte';
	import { radiusPreference, type RadiusMode } from '#lib/preferences.js';
	import { usePreference } from '@ui-sdk/svelte/preferences';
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

	const radius = usePreference(radiusPreference);
	const radiusModes: { value: RadiusMode; label: string }[] = [
		{ value: 'none', label: '0px' },
		{ value: 'sm', label: '4px' },
		{ value: 'md', label: '8px' }
	];
</script>

<div class="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-12 sm:gap-20 sm:px-8 sm:py-20">
	<section class="flex flex-col gap-6">
		<div class="flex flex-wrap items-center gap-2">
			<Badge data-variant="outline">Svelte 5 · SvelteKit 3</Badge>
			<Badge data-variant="secondary">Tailwind CSS v4</Badge>
			<Badge data-variant="secondary">No tailwind-merge</Badge>
		</div>
		<h1 class="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
			Svelte components your coding agent gets right the first time.
		</h1>
		<p class="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground">
			Copy-in components built on @ui-sdk/svelte's accessible behavior and styled with plain CSS
			layers. One typed API for every style choice, <code>data-variant</code> and
			<code>data-size</code>, so a wrong guess fails the type check instead of shipping unstyled.
		</p>
		<div class="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
			<Button data-size="lg">
				{#snippet render({ props })}
					<a {...props} href={resolve('/docs/installation')}>Get started</a>
				{/snippet}
			</Button>
			<Button data-variant="outline" data-size="lg">
				{#snippet render({ props })}
					<a {...props} href={resolve('/docs/components')}>Browse {COMPONENTS.length} components</a>
				{/snippet}
			</Button>
			<Button data-variant="ghost" data-size="lg">
				{#snippet render({ props })}
					<a {...props} href={resolve('/docs/agents')}>
						<span>Watch an agent fill a form</span>
						<ArrowRightIcon aria-hidden="true" />
					</a>
				{/snippet}
			</Button>
		</div>
	</section>

	<section aria-label="Live examples" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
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
						<Dialog.Trigger data-size="sm">Dialog</Dialog.Trigger>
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
								<Input defaultValue="/llms.txt" readonly />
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
									This can't be undone. An AI agent on this page has to ask you before it can press
									Delete.
								</AlertDialog.Description>
							</div>
							<div class="flex justify-end gap-2">
								<AlertDialog.Close>Cancel</AlertDialog.Close>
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
					<div role="group" aria-label="Corner radius" class="flex gap-2">
						{#each radiusModes as mode (mode.value)}
							<Button
								data-variant={radius.current.value === mode.value ? 'default' : 'outline'}
								data-size="sm"
								aria-pressed={radius.current.value === mode.value}
								onclick={(event) => radiusPreference.set(mode.value, { reason: 'press', event })}
								class="flex-1 font-mono"
							>
								{mode.label}
							</Button>
						{/each}
					</div>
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
	</section>

	<ComparisonSection />
</div>
