<script lang="ts">
	import './layout.css';
	import { tick } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import { radiusPreference, themePreference, type RadiusMode } from '#lib/preferences.js';
	import { Preferences, usePreference } from '@ui-sdk/svelte/preferences';
	import { COMPONENTS } from '#lib/docs/registry.js';
	import SearchDialog from '#lib/docs/SearchDialog.svelte';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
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
	let expandButton = $state<HTMLButtonElement>();
	let collapseButton = $state<HTMLButtonElement>();

	/* The pressed button is replaced by its counterpart, so move focus there instead of losing it. */
	async function setSidebarCollapsed(collapsed: boolean) {
		sidebarCollapsed = collapsed;
		await tick();
		(collapsed ? expandButton : collapseButton)?.focus();
	}
	let menuOpen = $state(false);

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

	const resourceLinks = [
		{ label: 'llms.txt', href: '/llms.txt' },
		{ label: 'SKILL.md', href: '/skill.md' },
		{ label: 'Registry', href: '/registry.json' }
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

	const radiusLabel = $derived(
		radiusModes.find((r) => r.value === radius.current.value)?.label ?? '0px'
	);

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
			class="sticky top-0 z-40 flex h-14 items-center justify-between bg-background px-2 lg:hidden"
		>
			<div class="flex items-center gap-1">
				<button
					type="button"
					aria-label="Open menu"
					aria-expanded={menuOpen}
					onclick={() => (menuOpen = true)}
					class="inline-flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground"
				>
					<PanelLeftIcon class="h-4 w-4" aria-hidden="true" />
				</button>
				<SearchDialog compact large />
			</div>
			<div class="flex items-center">
				<button
					type="button"
					aria-label={resolvedDark ? 'Switch to light mode' : 'Switch to dark mode'}
					onclick={toggleTheme}
					class="inline-flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground"
				>
					{#if resolvedDark}
						<SunIcon class="h-4 w-4" aria-hidden="true" />
					{:else}
						<MoonIcon class="h-4 w-4" aria-hidden="true" />
					{/if}
				</button>
			</div>
		</header>

		<Dialog.Root bind:open={menuOpen}>
			<Dialog.Content
				aria-label="Menu"
				class="m-0 h-dvh max-h-none w-full max-w-none translate-y-0 scale-100 justify-between gap-0 overflow-y-auto border-0 bg-sidebar p-0 shadow-none lg:hidden"
			>
				<div class="flex flex-col">
					<div class="flex h-14 items-center justify-between px-2">
						<a
							href={resolve('/')}
							onclick={() => (menuOpen = false)}
							class="inline-flex items-center gap-2 px-3 text-sm font-semibold tracking-tight text-foreground"
						>
							<span
								class="inline-flex h-5 w-5 items-center justify-center bg-foreground text-[11px] font-bold text-background"
								aria-hidden="true"
							>
								K
							</span>
							<span>Kanso</span>
						</a>
						<Dialog.Close
							data-variant="ghost"
							aria-label="Close menu"
							class="h-9 w-9 border-0 px-0 text-muted-foreground hover:bg-transparent hover:text-foreground"
						>
							<PanelLeftIcon class="h-4 w-4" aria-hidden="true" />
						</Dialog.Close>
					</div>
					<nav aria-label="Mobile navigation" class="flex flex-col px-5 pt-2">
						{#each [...primaryLinks, ...guideLinks] as link (link.href)}
							<a
								href={resolve(link.href)}
								onclick={() => (menuOpen = false)}
								aria-current={page.url.pathname === link.href ? 'page' : undefined}
								class="py-2 text-[22px] leading-snug text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
							>
								{link.label}
							</a>
						{/each}
					</nav>
				</div>

				<div class="flex flex-col gap-6 px-5 pt-10 pb-6">
					<div class="flex flex-col">
						<a
							href="https://github.com/oliverkutner/kanso"
							target="_blank"
							rel="external noreferrer"
							class="py-1.5 text-lg text-muted-foreground hover:text-foreground"
						>
							GitHub
						</a>
						<a
							href="mailto:oliverkutner@gmail.com"
							class="py-1.5 text-lg text-muted-foreground hover:text-foreground"
						>
							Support
						</a>
					</div>
					<div class="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs">
						{#each resourceLinks as link (link.href)}
							<a href={resolve(link.href)} class="py-1 text-muted-foreground hover:text-foreground">
								{link.label}
							</a>
						{/each}
					</div>
					<div class="flex items-center gap-1.5">
						<button
							type="button"
							aria-label={resolvedDark ? 'Switch to light mode' : 'Switch to dark mode'}
							onclick={toggleTheme}
							class="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-sidebar-border text-muted-foreground hover:text-foreground"
						>
							{#if resolvedDark}
								<SunIcon class="h-4 w-4" aria-hidden="true" />
							{:else}
								<MoonIcon class="h-4 w-4" aria-hidden="true" />
							{/if}
						</button>
						<button
							type="button"
							aria-label="Cycle corner radius"
							onclick={cycleRadius}
							class="inline-flex h-9 items-center justify-center rounded-sm border border-sidebar-border px-3 font-mono text-xs text-muted-foreground hover:text-foreground"
						>
							Radius {radiusLabel}
						</button>
					</div>
				</div>
			</Dialog.Content>
		</Dialog.Root>

		<!-- Collapsing narrows the sidebar to a rail instead of removing it, so the page never jumps down. -->
		<aside
			aria-label="Primary sidebar"
			class={[
				'hidden h-dvh shrink-0 overflow-hidden border-r border-border/80 bg-sidebar transition-[width] duration-200 ease-out motion-reduce:transition-none lg:sticky lg:top-0 lg:flex',
				sidebarCollapsed ? 'w-[52px]' : 'w-[228px]'
			]}
		>
			{#if sidebarCollapsed}
				<div class="flex h-full w-[52px] flex-col items-center justify-between py-4">
					<div class="flex flex-col items-center gap-1">
						<button
							type="button"
							aria-label="Expand sidebar"
							aria-expanded="false"
							bind:this={expandButton}
							onclick={() => setSidebarCollapsed(false)}
							class="inline-flex h-7 w-7 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
						>
							<PanelLeftIcon class="h-3.5 w-3.5" aria-hidden="true" />
						</button>
						<SearchDialog compact />
					</div>

					<div class="flex flex-col items-center gap-1.5 border-t border-sidebar-border/80 pt-3.5">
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
							aria-label="Cycle corner radius, now {radiusLabel}"
							onclick={cycleRadius}
							class="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-sidebar-border font-mono text-[10px] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
						>
							{radiusLabel}
						</button>
					</div>
				</div>
			{:else}
				<div class="flex h-full w-[228px] shrink-0 flex-col justify-between p-4">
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
								aria-expanded="true"
								bind:this={collapseButton}
								onclick={() => setSidebarCollapsed(true)}
								class="inline-flex h-7 w-7 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
							>
								<PanelLeftIcon class="h-3.5 w-3.5" aria-hidden="true" />
							</button>
						</div>
					</div>

					<div class="relative min-h-0 flex-1">
						<nav
							aria-label="Main navigation"
							class="kanso-no-scrollbar relative flex h-full flex-col gap-6 overflow-y-auto overscroll-contain pt-2 pb-10"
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
								<p
									class="text-[11px] font-medium tracking-wider text-muted-foreground/70 uppercase"
								>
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
								<p
									class="text-[11px] font-medium tracking-wider text-muted-foreground/70 uppercase"
								>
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
												<span class="h-1.5 w-1.5 bg-foreground/60" aria-hidden="true"></span>
												<span class="sr-only">(new)</span>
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
							{#each resourceLinks as link (link.href)}
								<a
									href={resolve(link.href)}
									class="text-muted-foreground transition-colors hover:text-foreground"
								>
									{link.label}
								</a>
							{/each}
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
								Radius {radiusLabel}
							</button>
						</div>
					</div>
				</div>
			{/if}
		</aside>

		<main class="relative flex min-h-dvh min-w-0 flex-1 flex-col bg-background">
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
