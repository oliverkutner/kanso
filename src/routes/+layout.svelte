<script lang="ts">
	import '@fontsource-variable/geist';
	import '@fontsource-variable/geist-mono';
	import './layout.css';
	import { MediaQuery } from 'svelte/reactivity';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import { radiusPreference, themePreference, type RadiusMode } from '#lib/preferences.js';
	import { Preferences, usePreference } from '@ui-sdk/svelte/preferences';
	import SearchDialog from '#lib/docs/SearchDialog.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';
	import SunIcon from '@lucide/svelte/icons/sun';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import XIcon from '@lucide/svelte/icons/x';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const theme = usePreference(themePreference);
	const radius = usePreference(radiusPreference);

	const navLinks = [
		{ label: 'Docs', href: '/docs' },
		{ label: 'Components', href: '/docs/components' }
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

	function isActive(href: string): boolean {
		const pathname = page.url.pathname;
		if (href === '/docs') {
			return (
				pathname === '/docs' ||
				(pathname.startsWith('/docs/') && !pathname.startsWith('/docs/components'))
			);
		}
		return pathname.startsWith(href);
	}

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
	<div class="flex min-h-dvh flex-col bg-background text-foreground">
		<header class="sticky top-0 z-40 border-b border-border/50 bg-background/95 backdrop-blur-xs">
			<div class="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-6">
				<div class="flex items-center gap-6">
					<a href={resolve('/')} class="text-sm font-semibold tracking-tight text-foreground">
						Kanso
					</a>
					<nav aria-label="Main navigation" class="hidden items-center gap-5 md:flex">
						{#each navLinks as link (link.href)}
							<a
								href={resolve(link.href)}
								class={[
									'text-[13.5px] transition-colors',
									isActive(link.href)
										? 'font-medium text-foreground'
										: 'text-muted-foreground hover:text-foreground'
								]}
							>
								{link.label}
							</a>
						{/each}
					</nav>
				</div>

				<div class="flex items-center gap-2">
					<SearchDialog />

					<div class="hidden h-4 w-px bg-border sm:block" aria-hidden="true"></div>

					<Button
						data-variant="ghost"
						data-size="sm"
						aria-label="Cycle corner radius"
						onclick={cycleRadius}
						class="hidden h-8 px-2 font-mono text-xs text-muted-foreground hover:text-foreground sm:inline-flex"
					>
						{radiusModes.find((r) => r.value === radius.current.value)?.label ?? '0px'}
					</Button>

					<Button
						data-variant="ghost"
						data-size="icon-sm"
						aria-label={resolvedDark ? 'Switch to light mode' : 'Switch to dark mode'}
						onclick={toggleTheme}
						class="text-muted-foreground hover:text-foreground"
					>
						{#if resolvedDark}
							<SunIcon class="h-4 w-4" aria-hidden="true" />
						{:else}
							<MoonIcon class="h-4 w-4" aria-hidden="true" />
						{/if}
					</Button>
				</div>
			</div>
		</header>

		<div class="flex-1">
			{@render children()}
		</div>
	</div>
</Preferences>

<Toast.Region>
	<Toast.Root>
		<div class="flex flex-col gap-0.5">
			<Toast.Title />
			<Toast.Description />
		</div>
		<div class="flex items-center gap-1.5">
			<Toast.Action data-variant="primary" />
			<Toast.Close aria-label="Dismiss notification">
				<XIcon class="h-3.5 w-3.5" aria-hidden="true" />
			</Toast.Close>
		</div>
	</Toast.Root>
</Toast.Region>
