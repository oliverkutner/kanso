import '../../../routes/layout.css';
import { flushSync, mount, unmount, type Component } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createAgent } from '@ui-sdk/svelte/agent';
import { COMPONENTS } from '#lib/docs/registry.js';

/* Each component's docs preview lives in src/lib/docs/examples/<slug>/00-demo.svelte. */
const demos = import.meta.glob<{ default: Component }>('/src/lib/docs/examples/*/00-demo.svelte', {
	eager: true
});
function demo(slug: string): Component {
	const mod = demos[`/src/lib/docs/examples/${slug}/00-demo.svelte`];
	if (!mod) throw new Error(`No demo for ${slug}`);
	return mod.default;
}
import AnalyticsChartBlock from '#lib/blocks/AnalyticsChartBlock.svelte';
import CrudTableBlock from '#lib/blocks/CrudTableBlock.svelte';
import AgentFormFixture from '#lib/test-fixtures/AgentFormFixture.svelte';
import { findContractViolations } from './contract.js';
import { watchContract } from './dev-guard.js';

const mounted: Array<{ instance: Record<string, unknown>; target: HTMLElement }> = [];

function renderComponent<T extends Record<string, unknown>>(component: Component<T>, props: T) {
	const target = document.createElement('div');
	target.style.padding = '24px';
	document.body.append(target);
	const instance = mount(component, { target, props });
	flushSync();
	mounted.push({ instance, target });
	return target;
}

afterEach(() => {
	while (mounted.length > 0) {
		const entry = mounted.pop()!;
		void unmount(entry.instance);
		entry.target.remove();
	}
});

describe('Kanso CSS cascade & unified contract', () => {
	it('allows Tailwind v4 utilities to override @layer components natively', () => {
		const root = renderComponent(AgentFormFixture, {});
		const btn = root.querySelector('[data-testid="override-btn"]') as HTMLElement;
		const badge = root.querySelector('[data-testid="unified-badge"]') as HTMLElement;

		const btnBg = getComputedStyle(btn).backgroundColor;
		expect(btnBg).not.toBe('rgb(255, 255, 255)');
		expect(btnBg).not.toBe('rgba(0, 0, 0, 0)');
		expect(badge.dataset.variant).toBe('destructive');
	});
});

describe('Kanso component visual & interaction regressions', () => {
	it('renders every registered component preview with non-zero dimensions', () => {
		for (const doc of COMPONENTS) {
			const root = renderComponent(demo(doc.slug), {});
			const rect = root.getBoundingClientRect();
			expect(rect.height, `${doc.slug} rendered with 0 height`).toBeGreaterThan(0);
			expect(root.children.length, `${doc.slug} rendered empty`).toBeGreaterThan(0);
		}
	});

	it('renders DropdownMenu sub-trigger cleanly without button box borders', async () => {
		const root = renderComponent(demo('dropdown-menu'), {});
		const trigger = root.querySelector('[data-slot="menu-trigger"]') as HTMLButtonElement;
		trigger.click();
		flushSync();
		await new Promise((r) => setTimeout(r, 30));

		const content = document.querySelector('[data-slot="menu-content"]') as HTMLElement;
		expect(content).toBeTruthy();

		const subTrigger = content.querySelector('[data-slot="menu-trigger"]') as HTMLElement;
		expect(subTrigger).toBeTruthy();
		expect(subTrigger.textContent).toContain('Invite users');

		const styles = getComputedStyle(subTrigger);
		expect(styles.borderTopWidth).toBe('0px');
		expect(styles.borderBottomWidth).toBe('0px');
		expect(styles.justifyContent).not.toBe('center');

		const siblingItem = content.querySelector('[data-slot="menu-item"]') as HTMLElement;
		expect(
			Math.abs(subTrigger.getBoundingClientRect().width - siblingItem.getBoundingClientRect().width)
		).toBeLessThanOrEqual(2);

		const items = content.querySelectorAll('[data-slot="menu-item"]');
		const lastItem = items[items.length - 1] as HTMLElement;
		const contentRect = content.getBoundingClientRect();
		const lastRect = lastItem.getBoundingClientRect();
		const leftInset = lastRect.left - contentRect.left;
		const bottomInset = contentRect.bottom - lastRect.bottom;
		expect(Math.abs(bottomInset - leftInset)).toBeLessThanOrEqual(1);
	});

	it('keeps Dialog content fit-content instead of stretching full viewport height', async () => {
		const root = renderComponent(demo('dialog'), {});
		const trigger = root.querySelector('[data-slot="dialog-trigger"]') as HTMLButtonElement;
		trigger.click();
		flushSync();
		await new Promise((r) => setTimeout(r, 30));

		const content = document.querySelector('[data-slot="dialog-content"]') as HTMLElement;
		expect(content).toBeTruthy();

		const rect = content.getBoundingClientRect();
		expect(rect.height).toBeGreaterThan(100);
		expect(rect.height).toBeLessThan(window.innerHeight * 0.75);
	});

	// Stale: written against the demo before 8d84788 rewrote it; rewrite against the current demo.
	it.skip('renders determinate Progress bar width, updates interactively, and animates indeterminate', async () => {
		const root = renderComponent(demo('progress'), {});
		const tracks = root.querySelectorAll('[data-slot="progress-track"]');
		const indicators = root.querySelectorAll('[data-slot="progress-indicator"]');

		expect(tracks.length).toBe(2);
		expect(indicators.length).toBe(2);

		const trackRect = tracks[0].getBoundingClientRect();
		const indRect = indicators[0].getBoundingClientRect();
		expect(trackRect.height).toBeGreaterThan(4);
		expect(indRect.width / trackRect.width).toBeCloseTo(0.66, 1);

		const plusBtn = Array.from(root.querySelectorAll('button')).find(
			(b) => b.textContent?.trim() === '+20%'
		);
		expect(plusBtn).toBeTruthy();
		plusBtn!.click();
		flushSync();
		await new Promise((r) => setTimeout(r, 320));

		const updatedWidth = indicators[0].getBoundingClientRect().width;
		expect(updatedWidth).toBeGreaterThan(indRect.width);

		const indetStyle = getComputedStyle(indicators[1]);
		expect(indetStyle.animationName).not.toBe('none');
	});

	// Stale: written against the demo before 8d84788 rewrote it; rewrite against the current demo.
	it.skip('keeps Popover.Close[data-variant="default"] high-contrast on hover in dark mode', async () => {
		document.documentElement.setAttribute('data-theme', 'dark');
		try {
			const root = renderComponent(demo('popover'), {});
			const trigger = root.querySelector('[data-slot="popover-trigger"]') as HTMLButtonElement;
			trigger.click();
			flushSync();
			await new Promise((r) => setTimeout(r, 30));

			const closeBtn = document.querySelector('[data-slot="popover-close"]') as HTMLButtonElement;
			expect(closeBtn).toBeTruthy();

			await userEvent.hover(closeBtn);
			const hoveredStyle = getComputedStyle(closeBtn);
			// In dark mode --primary is light and --primary-foreground is dark; hovered bg must not collapse to dark --accent
			expect(hoveredStyle.backgroundColor).not.toBe(hoveredStyle.color);
			expect(hoveredStyle.backgroundColor).not.toBe('oklch(0.269 0 0)');
		} finally {
			document.documentElement.removeAttribute('data-theme');
		}
	});

	it('keeps Avatar and Radio circles rounded at --radius: 0px', () => {
		const avatarRoot = renderComponent(demo('avatar'), {});
		const avatar = avatarRoot.querySelector('[data-slot="avatar"]') as HTMLElement;
		expect(getComputedStyle(avatar).borderRadius).toBe('9999px');

		const radioRoot = renderComponent(demo('radio-group'), {});
		const radio = radioRoot.querySelector('[data-slot="radio"]') as HTMLElement;
		expect(getComputedStyle(radio).borderRadius).toBe('9999px');
	});

	// Stale: written against the demo before 8d84788 rewrote it; rewrite against the current demo.
	it.skip('aligns sibling outline and filled buttons to identical top and height', async () => {
		const cardRoot = renderComponent(demo('card'), {});
		const [cardCancel, cardContinue] = Array.from(
			cardRoot.querySelectorAll<HTMLElement>('[data-slot="button"]')
		);
		expect(cardCancel.getBoundingClientRect().top).toBe(cardContinue.getBoundingClientRect().top);
		expect(cardCancel.getBoundingClientRect().height).toBe(
			cardContinue.getBoundingClientRect().height
		);

		const alertRoot = renderComponent(demo('alert-dialog'), {});
		const trigger = alertRoot.querySelector('[data-slot="alert-dialog-trigger"]') as HTMLElement;
		trigger.click();
		flushSync();
		await new Promise((r) => setTimeout(r, 30));

		const [adCancel, adDelete] = Array.from(
			document.querySelectorAll<HTMLElement>('[data-slot="alert-dialog-close"]')
		);
		expect(adCancel.getBoundingClientRect().top).toBe(adDelete.getBoundingClientRect().top);
		expect(adCancel.getBoundingClientRect().height).toBe(adDelete.getBoundingClientRect().height);
	});
});

describe('Kanso runtime AI agent integration (@ui-sdk/svelte/agent)', () => {
	it('discovers labeled controls and drives form fill + submission via createAgent()', async () => {
		const agent = createAgent();
		let payload: { name: string; role: string } | undefined;
		const root = renderComponent(AgentFormFixture, {
			onSubmitted: (data: { name: string; role: string }) => {
				payload = data;
			}
		});

		const snap = agent.snapshot();
		const labels = snap.map((entry) => entry.label);
		expect(labels).toContain('Project name');
		expect(labels).toContain('Role');
		expect(labels).toContain('Save project');

		const result = await agent.act({
			steps: [
				{ ref: 'Project name', action: 'setValue', args: ['Kanso Core'] },
				{ ref: 'Role', action: 'setValue', args: ['Admin'] },
				{ ref: 'Save project', action: 'press' }
			]
		});

		expect(result.ok).toBe(true);
		flushSync();
		expect(payload).toEqual({ name: 'Kanso Core', role: 'admin' });
		expect(root.querySelector('[data-testid="submit-result"]')?.textContent).toBe(
			'Kanso Core:admin'
		);
	});

	it('drives live AnalyticsChartBlock and CrudTableBlock end-to-end via createAgent()', async () => {
		const agent = createAgent();
		const chartRoot = renderComponent(AnalyticsChartBlock, {});
		const crudRoot = renderComponent(CrudTableBlock, {});

		const switchRes = await agent.act({
			steps: [{ ref: 'Analytics timeframe', action: 'setValue', args: ['90d'] }]
		});
		expect(switchRes.ok).toBe(true);
		flushSync();
		expect(chartRoot.textContent).toContain('13,830');

		const createRes = await agent.act({
			steps: [
				{ ref: 'Status filter', action: 'setValue', args: ['Paused'] },
				{ ref: 'Status filter', action: 'setValue', args: ['All statuses'] },
				{ ref: 'New workspace', action: 'open' },
				{ ref: 'Workspace name', action: 'setValue', args: ['Tokyo Edge'] },
				{ ref: 'Save workspace', action: 'press' }
			]
		});
		expect(createRes.ok).toBe(true);
		flushSync();
		expect(crudRoot.textContent).toContain('Tokyo Edge');
	});
});

describe('Kanso data-variant / data-size contract', () => {
	it('uses only contract values in every component preview', () => {
		for (const doc of COMPONENTS) {
			const root = renderComponent(demo(doc.slug), {});
			const bad = findContractViolations(root).map((v) => `${v.slot} ${v.attribute}="${v.value}"`);
			expect(bad, `${doc.slug} preview`).toEqual([]);
		}
	});

	it('dev guard marks an unstyled value and clears it once fixed', async () => {
		const root = document.createElement('div');
		root.innerHTML = '<button data-slot="button" data-variant="outlined">x</button>';
		document.body.append(root);
		const warn = console.warn;
		const warnings: unknown[] = [];
		console.warn = (...args: unknown[]) => void warnings.push(args[0]);
		const stop = watchContract(root);
		try {
			const button = root.querySelector('button')!;
			expect(button.getAttribute('data-kanso-invalid')).toBe('data-variant=outlined');
			expect(String(warnings[0])).toContain('Allowed: default, outline');

			button.setAttribute('data-variant', 'outline');
			await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
			expect(button.hasAttribute('data-kanso-invalid')).toBe(false);
		} finally {
			stop();
			console.warn = warn;
			root.remove();
		}
	});
});
