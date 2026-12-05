import '../../../../routes/layout.css';
import { flushSync, mount, unmount } from 'svelte';
import { afterAll, afterEach, beforeEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import SidebarFixture from '#lib/test-fixtures/SidebarFixture.svelte';

const mounted: Array<{ instance: Record<string, unknown>; target: HTMLElement }> = [];

function render(props: { open?: boolean; cookieName?: string | false } = {}) {
	const target = document.createElement('div');
	document.body.append(target);
	const instance = mount(SidebarFixture, { target, props });
	flushSync();
	mounted.push({ instance, target });
	return target;
}

const settle = (ms = 50) => new Promise((resolve) => setTimeout(resolve, ms));

beforeEach(async () => {
	await page.viewport(1280, 800);
});

/* Files run one after another in the same browser, so hand the next one the default viewport. */
afterAll(async () => {
	await page.viewport(414, 896);
});

afterEach(() => {
	while (mounted.length > 0) {
		const entry = mounted.pop()!;
		void unmount(entry.instance);
		entry.target.remove();
	}
	document.cookie = 'kanso_test_sidebar=; path=/; max-age=0';
});

describe('Sidebar', () => {
	it('collapses to an icon rail from the Rail and folds away badge and action', async () => {
		const root = render();
		const aside = root.querySelector<HTMLElement>('[data-slot="sidebar"]')!;
		root.querySelector<HTMLButtonElement>('[data-slot="sidebar-rail"]')!.click();
		flushSync();
		await settle(300);
		expect(aside.dataset.state).toBe('collapsed');
		expect(aside.getBoundingClientRect().width).toBe(48);
		for (const slot of ['sidebar-menu-badge', 'sidebar-menu-action']) {
			const el = root.querySelector<HTMLElement>(`[data-slot="${slot}"]`)!;
			expect(getComputedStyle(el).display, slot).toBe('none');
		}
	});

	it('shows the MenuButton tooltip only on the collapsed icon rail', async () => {
		const root = render();
		const button = root.querySelector<HTMLElement>('[data-slot="sidebar-menu-button"]')!;
		const tooltip = () =>
			[...document.querySelectorAll('[role="tooltip"]')].find(
				(el) => el.textContent?.trim() === 'Projects'
			);

		await userEvent.hover(button);
		await settle(800);
		expect(tooltip()?.hasAttribute('data-open') ?? false).toBe(false);
		await userEvent.unhover(button);

		root.querySelector<HTMLButtonElement>('[data-slot="sidebar-rail"]')!.click();
		flushSync();
		await settle(300);
		await userEvent.hover(button);
		await settle(800);
		expect(tooltip()?.hasAttribute('data-open')).toBe(true);
		expect(tooltip()?.getAttribute('data-side')).toBe('right');
	});

	it('hides a showOnHover action until its item is hovered, where hover exists', async () => {
		const root = render();
		const item = root.querySelector<HTMLElement>('[data-slot="sidebar-menu-item"]')!;
		const action = root.querySelector<HTMLElement>('[data-slot="sidebar-menu-action"]')!;
		const hoverable = matchMedia('(hover: hover)').matches;
		expect(getComputedStyle(action).opacity).toBe(hoverable ? '0' : '1');
		await userEvent.hover(item);
		await settle(200);
		expect(getComputedStyle(action).opacity).toBe('1');
	});

	it('writes its state to the cookie when cookieName is set', () => {
		const root = render({ cookieName: 'kanso_test_sidebar' });
		root.querySelector<HTMLButtonElement>('[data-sidebar="trigger"]')!.click();
		flushSync();
		expect(document.cookie).toContain('kanso_test_sidebar=false');
		root.querySelector<HTMLButtonElement>('[data-sidebar="trigger"]')!.click();
		flushSync();
		expect(document.cookie).toContain('kanso_test_sidebar=true');
	});

	it('writes no cookie by default in the fixture (cookieName={false})', () => {
		const root = render();
		root.querySelector<HTMLButtonElement>('[data-sidebar="trigger"]')!.click();
		flushSync();
		expect(document.cookie).not.toContain('kanso_test_sidebar');
	});

	it('opens a drawer without a rail on phones', async () => {
		await page.viewport(375, 800);
		await settle(100);
		const root = render();
		expect(root.querySelector('[data-slot="sidebar-rail"]')).toBeNull();
		root.querySelector<HTMLButtonElement>('[data-sidebar="trigger"]')!.click();
		flushSync();
		await settle(300);
		expect(document.querySelector('[data-sidebar="mobile"]')).not.toBeNull();
	});
});
