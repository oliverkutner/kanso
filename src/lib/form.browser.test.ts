import '../routes/layout.css';
import { flushSync, mount, unmount, type Component } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createAgent } from '@ui-sdk/svelte/agent';
import SignupDemo from '#lib/docs/examples/forms/00-demo.svelte';
import NumberExample from '#lib/docs/examples/forms/07-number.svelte';
import ServerErrorsExample from '#lib/docs/examples/forms/09-server-errors.svelte';
import ArrayExample from '#lib/docs/examples/forms/10-array.svelte';

const mounted: Array<{ instance: Record<string, unknown>; target: HTMLElement }> = [];

function render(component: Component) {
	const target = document.createElement('div');
	document.body.append(target);
	const instance = mount(component, { target });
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

const settle = () => new Promise((resolve) => setTimeout(resolve, 50));
const errors = (root: HTMLElement) =>
	[...root.querySelectorAll('[data-slot="field-error"]')].map((el) => el.textContent?.trim());

describe('#lib/form.js helpers', () => {
	it('shows the same schema messages for typed and agent input', async () => {
		const typed = render(SignupDemo);
		await userEvent.type(typed.querySelector('input[autocomplete="name"]')!, 'A');
		await userEvent.click(typed.querySelector('button[type="submit"]')!);
		await settle();
		const typedErrors = errors(typed);
		expect(typedErrors).toContain('Enter at least 2 characters.');
		void unmount(mounted.pop()!.instance);
		typed.remove();

		const viaAgent = render(SignupDemo);
		const result = await createAgent().act({
			steps: [
				{ ref: 'Name', action: 'setValue', args: ['A'] },
				{ ref: 'Create account', action: 'press' }
			]
		});
		await settle();
		expect(result.ok).toBe(true);
		expect(errors(viaAgent)).toEqual(typedErrors);
	});

	it('submits typed output once an agent fills text, radio and checkbox fields', async () => {
		const root = render(SignupDemo);
		const agent = createAgent();
		const terms = agent
			.snapshot()
			.find((entry) => entry.component === 'checkbox' && entry.label?.includes('terms'));
		const result = await agent.act({
			steps: [
				{ ref: 'Name', action: 'setValue', args: ['Ada Lovelace'] },
				{ ref: 'Email', action: 'setValue', args: ['ada@example.com'] },
				{ ref: 'Plan', action: 'setValue', args: ['Team'] },
				{ ref: terms!.ref, action: 'setChecked', args: [true] },
				{ ref: 'Create account', action: 'press' }
			]
		});
		await settle();
		expect(result.ok).toBe(true);
		expect(errors(root)).toEqual([]);
		expect(JSON.parse(root.querySelector('output')!.textContent)).toEqual({
			name: 'Ada Lovelace',
			email: 'ada@example.com',
			plan: 'team',
			terms: true
		});
	});

	it('reports an empty number input, then revalidates as the value changes', async () => {
		const root = render(NumberExample);
		const agent = createAgent();
		await agent.act({ steps: [{ ref: 'Update plan', action: 'press' }] });
		await settle();
		expect(errors(root)).toEqual(['Enter a number of seats.']);

		await agent.act({ steps: [{ ref: 'Seats', action: 'setValue', args: [60] }] });
		await settle();
		expect(errors(root)).toEqual(['Contact sales for more than 50 seats.']);

		await agent.act({
			steps: [
				{ ref: 'Seats', action: 'setValue', args: [12] },
				{ ref: 'Update plan', action: 'press' }
			]
		});
		await settle();
		expect(errors(root)).toEqual([]);
		expect(root.querySelector('output')?.textContent).toContain('12 seats');
	});

	it('puts a server error on its field with setErrors', async () => {
		const root = render(ServerErrorsExample);
		await createAgent().act({
			steps: [
				{ ref: 'Username', action: 'setValue', args: ['admin'] },
				{ ref: 'Claim username', action: 'press' }
			]
		});
		await new Promise((resolve) => setTimeout(resolve, 600));
		expect(errors(root)).toEqual(['That username is taken.']);
	});

	it('validates the array itself once every row is removed', async () => {
		const root = render(ArrayExample);
		await userEvent.click(root.querySelector('[aria-label="Remove link 1"]')!);
		await userEvent.click(root.querySelector('button[type="submit"]')!);
		await settle();
		expect(root.querySelectorAll('input').length).toBe(0);
		expect(errors(root)).toEqual(['Add at least one link.']);
	});
});
