<script module lang="ts">
	export const meta = {
		title: 'New Password',
		description:
			'autocomplete="new-password" invites the browser to suggest one; the rules update as you type.'
	};
</script>

<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import * as PasswordInput from '#lib/components/ui/password-input/index.js';
	import CheckIcon from '@lucide/svelte/icons/check';
	import EyeIcon from '@lucide/svelte/icons/eye';
	import EyeOffIcon from '@lucide/svelte/icons/eye-off';
	import XIcon from '@lucide/svelte/icons/x';

	const rules = [
		{ label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
		{ label: 'A number', test: (p: string) => /\d/.test(p) },
		{ label: 'Upper and lower case', test: (p: string) => /[a-z]/.test(p) && /[A-Z]/.test(p) }
	];

	let password = $state('');
</script>

<Field.Root name="new-password" class="w-full max-w-xs">
	<Field.Label>Create a password</Field.Label>
	<PasswordInput.Root
		value={password}
		onValueChange={(next) => (password = next)}
		data-agent-secret
	>
		<PasswordInput.Control autocomplete="new-password" />
		<PasswordInput.Toggle aria-label="Toggle password visibility">
			{#snippet children(state)}
				{#if state.visible}<EyeOffIcon aria-hidden="true" />{:else}<EyeIcon
						aria-hidden="true"
					/>{/if}
			{/snippet}
		</PasswordInput.Toggle>
	</PasswordInput.Root>
	<ul class="m-0 flex list-none flex-col gap-1 p-0 text-xs" aria-label="Password rules">
		{#each rules as rule (rule.label)}
			{@const ok = rule.test(password)}
			<li class={['flex items-center gap-1.5', ok ? 'text-foreground' : 'text-muted-foreground']}>
				{#if ok}<CheckIcon class="size-3.5" aria-hidden="true" />{:else}<XIcon
						class="size-3.5"
						aria-hidden="true"
					/>{/if}
				{rule.label}
				<span class="sr-only">{ok ? '(met)' : '(not met)'}</span>
			</li>
		{/each}
	</ul>
</Field.Root>
