<script lang="ts">
	import { resolve } from '$app/paths';
	import { COMPONENTS, allComponentsToMarkdown, getNewComponents } from '#lib/docs/registry.js';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';
	import * as Table from '#lib/components/ui/table/index.js';

	/* shadcn-svelte names that differ in Kanso. Same-named components are left out. */
	const SHADCN_MAP: { shadcn: string; kanso: string; slug?: string }[] = [
		{ shadcn: 'Sheet', kanso: 'Drawer with side="left | right | top | bottom"', slug: 'drawer' },
		{ shadcn: 'Sonner', kanso: 'Toast — toast(), toast.success(), toast.promise()', slug: 'toast' },
		{ shadcn: 'Context Menu', kanso: 'DropdownMenu.ContextTrigger', slug: 'dropdown-menu' },
		{ shadcn: 'Toggle Group', kanso: 'Toggle.Group', slug: 'toggle' },
		{ shadcn: 'Range Calendar', kanso: 'Calendar with mode="range"', slug: 'calendar' },
		{ shadcn: 'Input OTP', kanso: 'OTPInput', slug: 'otp-input' },
		{ shadcn: 'Radio Group', kanso: 'RadioGroup', slug: 'radio-group' },
		{
			shadcn: 'Data Table',
			kanso: 'Table, plus the CRUD block for sorting and filtering',
			slug: 'table'
		},
		{ shadcn: 'Chart', kanso: 'The chart blocks (layerchart) and the --chart-* tokens' },
		{
			shadcn: 'Aspect Ratio, Typography',
			kanso: 'Tailwind utilities such as aspect-video and text-sm'
		},
		{
			shadcn: 'Sidebar',
			kanso: 'Sidebar — same parts; collapsible="offcanvas | icon", a Drawer on phones',
			slug: 'sidebar'
		}
	];

	const newComponents = getNewComponents();
	const firstComponent = COMPONENTS[0];
	const pageMarkdown = allComponentsToMarkdown();
	const tocItems = [
		...(newComponents.length ? [{ id: 'new', label: 'New' }] : []),
		{ id: 'all', label: 'All components' },
		{ id: 'shadcn', label: 'Coming from shadcn-svelte' }
	];
</script>

<svelte:head>
	<title>Components — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
				<h1 class="text-3xl font-semibold tracking-tight">Components</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					copyMessage="Copied components index as Markdown"
					prev={{ label: 'AI & Agents', route: '/docs/agents' }}
					next={firstComponent
						? { label: firstComponent.name, slug: firstComponent.slug }
						: undefined}
				/>
			</div>
			<p class="text-base leading-relaxed text-muted-foreground">
				{COMPONENTS.length} components. Each one is a folder you copy into your project: an
				<code>index.ts</code> and, for styled parts, a CSS file.
			</p>
		</header>

		{#if newComponents.length > 0}
			<section id="new" class="gap-heading flex flex-col">
				<h2 class="text-xl font-semibold tracking-tight">New</h2>
				<div class="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3">
					{#each newComponents as item (item.slug)}
						<a
							href={resolve('/docs/components/[slug]', { slug: item.slug })}
							class="inline-flex items-center gap-2 py-1.5 text-base font-medium text-foreground underline-offset-4 hover:underline"
						>
							<span>{item.name}</span>
						</a>
					{/each}
				</div>
			</section>
		{/if}

		<section id="all" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">All components</h2>
			<div class="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3">
				{#each COMPONENTS as item (item.slug)}
					<a
						href={resolve('/docs/components/[slug]', { slug: item.slug })}
						class="inline-flex items-center gap-2 py-1.5 text-base font-medium text-foreground underline-offset-4 hover:underline"
					>
						<span>{item.name}</span>
						{#if item.isNew}
							<span class="h-1.5 w-1.5 bg-foreground" aria-hidden="true"></span>
							<span class="sr-only">(new)</span>
						{/if}
					</a>
				{/each}
			</div>
		</section>
		<section id="shadcn" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Coming from shadcn-svelte</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Most names match. These are the ones that differ. Kanso styles parts with
				<code>data-variant</code> and <code>data-size</code> instead of <code>variant</code> props,
				and has no <code>cn()</code>: pass Tailwind classes and they win.
			</p>
			<div class="overflow-x-auto">
				<Table.Root>
					<Table.Header>
						<Table.Row>
							<Table.Head>shadcn-svelte</Table.Head>
							<Table.Head>Kanso</Table.Head>
						</Table.Row>
					</Table.Header>
					<Table.Body>
						{#each SHADCN_MAP as row (row.shadcn)}
							<Table.Row>
								<Table.Cell>{row.shadcn}</Table.Cell>
								<Table.Cell class="whitespace-normal">
									{#if row.slug}
										<a
											href={resolve('/docs/components/[slug]', { slug: row.slug })}
											class="underline underline-offset-4"
										>
											{row.kanso}
										</a>
									{:else}
										{row.kanso}
									{/if}
								</Table.Cell>
							</Table.Row>
						{/each}
					</Table.Body>
				</Table.Root>
			</div>
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
