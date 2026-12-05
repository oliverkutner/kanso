import '../../routes/layout.css';
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createAgent } from '@ui-sdk/svelte/agent';
import { findContractViolations } from '#lib/components/ui/contract.js';
import BenchmarkShowcase from '#lib/docs/BenchmarkShowcase.svelte';
import LiveBenchmark from '#lib/docs/LiveBenchmark.svelte';

const mounted: Array<{ instance: Record<string, unknown>; target: HTMLElement }> = [];

function renderShowcase() {
	const target = document.createElement('div');
	target.style.padding = '24px';
	document.body.append(target);
	const instance = mount(BenchmarkShowcase, { target, props: {} });
	flushSync();
	mounted.push({ instance, target });
	return target;
}

function renderLiveBenchmark() {
	const target = document.createElement('div');
	target.style.padding = '24px';
	document.body.append(target);
	const instance = mount(LiveBenchmark, { target, props: {} });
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

describe('BenchmarkShowcase head-to-head graphs', () => {
	it('switches benchmark views via createAgent() with zero contract violations', async () => {
		const root = renderShowcase();
		expect(findContractViolations(root)).toEqual([]);

		const agent = createAgent();
		const res = await agent.act({
			steps: [
				{ ref: 'SSR HTML weight', action: 'press' },
				{ ref: 'AI agent cost', action: 'press' }
			]
		});
		expect(res.ok).toBe(true);
		expect(root.textContent).toContain('Runtime agent task on Svelte');
		expect(findContractViolations(root)).toEqual([]);
	});
});

describe('LiveBenchmark interactive lab', () => {
	it('has zero SLOT_CONTRACT violations and switches tabs via createAgent()', async () => {
		const root = renderLiveBenchmark();
		expect(findContractViolations(root)).toEqual([]);

		const agent = createAgent();
		const res = await agent.act({
			steps: [{ ref: 'DOM attribute weight', action: 'press' }]
		});
		expect(res.ok).toBe(true);
		const btn500 = Array.from(root.querySelectorAll('button')).find(
			(b) => b.textContent?.trim() === '500 rows'
		);
		expect(btn500).toBeTruthy();
		await userEvent.click(btn500!);
		expect(root.textContent).toContain('Actual rendered <button> tag');
		expect(findContractViolations(root)).toEqual([]);
	});

	it('runs the live speed race and reports real DOM measurements', async () => {
		const root = renderLiveBenchmark();
		const buttons = Array.from(root.querySelectorAll('button'));
		const btn250 = buttons.find((b) => b.textContent?.trim() === '250 buttons');
		const runBtn = buttons.find((b) => b.textContent?.includes('Run live race'));
		expect(btn250).toBeTruthy();
		expect(runBtn).toBeTruthy();

		await userEvent.click(btn250!);
		await userEvent.click(runBtn!);

		await expect
			.poll(() => root.textContent ?? '', { timeout: 10000 })
			.toContain('Live DOM class attribute bytes (250 nodes)');
		expect(findContractViolations(root)).toEqual([]);
	});
});
