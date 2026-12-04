<script lang="ts">
	import './layout.css';
	import { MediaQuery } from 'svelte/reactivity';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import { radiusPreference, themePreference, type RadiusMode } from '#lib/preferences.js';
	import { Preferences, usePreference } from '@ui-sdk/svelte/preferences';
	import { BLOCK_CATALOG } from '#lib/blocks/catalog.js';
	import { COMPONENTS } from '#lib/docs/registry.js';
	import SearchDialog from '#lib/docs/SearchDialog.svelte';
	import * as Toast from '#lib/components/ui/toast/index.js';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import PanelLeftIcon from '@lucide/svelte/icons/panel-left';
	import SunIcon from '@lucide/svelte/icons/sun';
	import XIcon from '@lucide/svelte/icons/x';
	import type { LayoutProps } from './$types';
	import { watchContract } from '#lib/components/ui/dev-guard.js';

	let { children }: LayoutProps = $props();

	const theme = usePreference(themePreference);
	const radius = usePreference(radiusPreference);

	let sidebarCollapsed = $state(false);

	$effect(() => {
		if (import.meta.env.DEV) return watchContract();
	});

	const primaryLinks = [
		{ label: 'Blocks', href: '/blocks' },
		{ label: 'Components', href: '/docs/components' }
	] as const;

	const guideLinks = [
		{ label: 'Introduction', href: '/docs' },
		{ label: 'Installation', href: '/docs/installation' },
		{ label: 'Theming', href: '/docs/theming' },
		{ label: 'AI & Agents', href: '/docs/agents' }
	] as const;

	const radiusModes: { value: RadiusMode; label: string }[] = [
		{ value: 'none', label: '0px' },
		{ value: 'sm', label: '4px' },
		{ value: 'md', label: '8px' }
	];

	const prefersDark = new MediaQuery('prefers-color-scheme: dark');

	const resolvedDark = $derived(
		theme.current.value === 'dark' || (theme.current.value === 'system' && prefersDark.current)
	);

	function toggleTheme(event: MouseEvent) {
		const next = resolvedDark ? 'light' : 'dark';
		themePreference.set(next, { reason: 'press', event });
	}

	function cycleRadius(event: MouseEvent) {
		const index = radiusModes.findIndex((r) => r.value === radius.current.value);
		const next = radiusModes[(index + 1) % radiusModes.length];
		radiusPreference.set(next.value, { reason: 'press', event });
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Kanso — Lean, CSS-First, AI-Ready UI for Svelte 5</title>
</svelte:head>

<Preferences preferences={[themePreference, radiusPreference]}>
	<div class="flex min-h-dvh flex-col bg-background text-foreground lg:flex-row">
		<header
			class="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-sidebar/95 px-4 backdrop-blur-xs lg:hidden"
		>
			<div class="flex items-center gap-4">
				<a href={resolve('/')} class="text-sm font-semibold tracking-tight text-foreground">
					Kanso
				</a>
				<nav aria-label="Mobile navigation" class="flex items-center gap-3 text-xs">
					<a href={resolve('/blocks')} class="text-muted-foreground hover:text-foreground">
						Blocks
					</a>
					<a href={resolve('/docs/components')} class="text-muted-foreground hover:text-foreground">
						Components
					</a>
					<a href={resolve('/docs')} class="text-muted-foreground hover:text-foreground">Guides</a>
				</nav>
			</div>
			<div class="flex items-center gap-1">
				<SearchDialog compact />
				<button
					type="button"
					aria-label={resolvedDark ? 'Switch to light mode' : 'Switch to dark mode'}
					onclick={toggleTheme}
					class="inline-flex h-7 w-7 items-center justify-center rounded-sm text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
				>
					{#if resolvedDark}
						<SunIcon class="h-3.5 w-3.5" aria-hidden="true" />
					{:else}
						<MoonIcon class="h-3.5 w-3.5" aria-hidden="true" />
					{/if}
				</button>
			</div>
		</header>

		{#if !sidebarCollapsed}
			<aside
				aria-label="Primary sidebar"
				class="hidden h-dvh w-[228px] shrink-0 flex-col justify-between border-r border-border/80 bg-sidebar p-4 lg:sticky lg:top-0 lg:flex"
			>
				<div class="flex items-center justify-between pb-5">
					<a
						href={resolve('/')}
						class="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
					>
						<span
							class="inline-flex h-5 w-5 items-center justify-center bg-foreground text-[11px] font-bold text-background"
							aria-hidden="true"
						>
							K
						</span>
						<span>Kanso</span>
					</a>
					<div class="flex items-center gap-0.5">
						<SearchDialog compact />
						<button
							type="button"
							aria-label="Collapse sidebar"
							onclick={() => (sidebarCollapsed = true)}
							class="inline-flex h-7 w-7 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
						>
							<PanelLeftIcon class="h-3.5 w-3.5" aria-hidden="true" />
						</button>
					</div>
				</div>

				<div class="relative min-h-0 flex-1">
					<nav
						aria-label="Main navigation"
						class="kanso-no-scrollbar flex h-full flex-col gap-6 overflow-y-auto overscroll-contain pt-2 pb-10"
					>
						<div class="flex flex-col gap-1.5">
							{#each primaryLinks as link (link.href)}
								{@const active = page.url.pathname === link.href}
								<a
									href={resolve(link.href)}
									class={[
										'text-[13.5px] leading-snug transition-colors',
										active
											? 'font-medium text-foreground'
											: 'text-muted-foreground hover:text-foreground'
									]}
								>
									{link.label}
								</a>
							{/each}
						</div>

						<div class="flex flex-col gap-2">
							<p class="text-[11px] font-medium tracking-wider text-muted-foreground/70 uppercase">
								Guides
							</p>
							<div class="flex flex-col gap-1.5">
								{#each guideLinks as section (section.href)}
									{@const active = page.url.pathname === section.href}
									<a
										href={resolve(section.href)}
										class={[
											'text-[13.5px] leading-snug transition-colors',
											active
												? 'font-medium text-foreground'
												: 'text-muted-foreground hover:text-foreground'
										]}
									>
										{section.label}
									</a>
								{/each}
							</div>
						</div>

						<div class="flex flex-col gap-2">
							<p class="text-[11px] font-medium tracking-wider text-muted-foreground/70 uppercase">
								Components
							</p>
							<div class="flex flex-col gap-1.5">
								{#each COMPONENTS as item (item.slug)}
									{@const href = resolve('/docs/components/[slug]', { slug: item.slug })}
									{@const active = page.url.pathname === href}
									<a
										{href}
										class={[
											'inline-flex items-center gap-2 text-[13.5px] leading-snug transition-colors',
											active
												? 'font-medium text-foreground'
												: 'text-muted-foreground hover:text-foreground'
										]}
									>
										<span>{item.name}</span>
										{#if item.isNew}
											<span class="h-1.5 w-1.5 bg-foreground/60" aria-label="New"></span>
										{/if}
									</a>
								{/each}
							</div>
						</div>
					</nav>
					<div
						class="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-sidebar to-transparent"
						aria-hidden="true"
					></div>
					<div
						class="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-sidebar to-transparent"
						aria-hidden="true"
					></div>
				</div>

				<div class="flex flex-col gap-3 border-t border-sidebar-border/80 pt-3.5">
					<div class="flex flex-col gap-1.5 text-[13px]">
						<a
							href="https://github.com/oliverkutner/kanso"
							target="_blank"
							rel="external noreferrer"
							class="text-muted-foreground transition-colors hover:text-foreground"
						>
							GitHub
						</a>
						<a
							href="mailto:oliverkutner@gmail.com"
							class="text-muted-foreground transition-colors hover:text-foreground"
						>
							Support
						</a>
					</div>

					<div class="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
						<a
							href={resolve('/llms.txt')}
							class="text-muted-foreground transition-colors hover:text-foreground"
						>
							llms.txt
						</a>
						<a
							href={resolve('/skill.md')}
							class="text-muted-foreground transition-colors hover:text-foreground"
						>
							SKILL.md
						</a>
						<a
							href={resolve('/registry.json')}
							class="text-muted-foreground transition-colors hover:text-foreground"
						>
							registry
						</a>
					</div>

					<div class="flex items-center gap-1.5">
						<button
							type="button"
							aria-label={resolvedDark ? 'Switch to light mode' : 'Switch to dark mode'}
							onclick={toggleTheme}
							class="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-sidebar-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
						>
							{#if resolvedDark}
								<SunIcon class="h-3.5 w-3.5" aria-hidden="true" />
							{:else}
								<MoonIcon class="h-3.5 w-3.5" aria-hidden="true" />
							{/if}
						</button>

						<button
							type="button"
							aria-label="Cycle corner radius"
							onclick={cycleRadius}
							class="inline-flex h-7 items-center justify-center rounded-sm border border-sidebar-border px-2 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
						>
							{radiusModes.find((r) => r.value === radius.current.value)?.label ?? '0px'}
						</button>
					</div>
				</div>
			</aside>
		{/if}

		<main class="relative flex min-h-dvh min-w-0 flex-1 flex-col bg-background">
			{#if sidebarCollapsed}
				<div class="hidden items-center gap-1 lg:fixed lg:top-4 lg:left-4 lg:z-30 lg:flex">
					<button
						type="button"
						aria-label="Expand sidebar"
						onclick={() => (sidebarCollapsed = false)}
						class="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-background/90 text-muted-foreground backdrop-blur-xs transition-colors hover:bg-secondary hover:text-foreground"
					>
						<PanelLeftIcon class="h-3.5 w-3.5" aria-hidden="true" />
					</button>
					<SearchDialog compact />
				</div>
			{/if}

			<div class="flex-1">
				{@render children()}
			</div>
		</main>
	</div>
</Preferences>

<Toast.Region>
	<Toast.Root>
		<div class="flex flex-col gap-0.5">
			<Toast.Title />
			<Toast.Description />
		</div>
		<div class="flex items-center gap-1.5">
			<Toast.Action data-variant="default" />
			<Toast.Close aria-label="Dismiss notification">
				<XIcon class="h-3.5 w-3.5" aria-hidden="true" />
			</Toast.Close>
		</div>
	</Toast.Root>
</Toast.Region>
