<script lang="ts">
	import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { ActionButton, Button } from '#lib/components/ui/button/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import * as Select from '#lib/components/ui/select/index.js';

	interface Props {
		onSubmitted?: (payload: { name: string; role: string }) => void;
	}

	let { onSubmitted }: Props = $props();

	let name = $state('');
	let role = $state('editor');
	let submitted = $state(false);
	let deleted = $state(false);

	const roleItems = [
		{ value: 'viewer', label: 'Viewer' },
		{ value: 'editor', label: 'Editor' },
		{ value: 'admin', label: 'Admin' }
	];

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		submitted = true;
		onSubmitted?.({ name, role });
	}
</script>

<div class="flex flex-col gap-4 p-6">
	<div class="flex items-center gap-2">
		<Button data-testid="override-btn" data-variant="outline" class="bg-red-500 text-white">
			Overridden
		</Button>
		<Badge data-testid="unified-badge" data-variant="destructive">Destructive</Badge>
	</div>

	<form onsubmit={handleSubmit} class="flex flex-col gap-3">
		<Field.Root name="name">
			<Field.Label>Project name</Field.Label>
			<Input.Root bind:value={name} required />
		</Field.Root>

		<Field.Root name="role">
			<Field.Label>Role</Field.Label>
			<Select.Root items={roleItems} bind:value={role}>
				<Select.Trigger>
					<Select.Value />
				</Select.Trigger>
				<Select.Content>
					{#each roleItems as item (item.value)}
						<Select.Item value={item.value}>
							{item.label}
							<Select.ItemIndicator />
						</Select.Item>
					{/each}
				</Select.Content>
			</Select.Root>
		</Field.Root>

		<ActionButton type="submit">Save project</ActionButton>
	</form>

	{#if submitted}
		<p data-testid="submit-result">{name}:{role}</p>
	{/if}

	<AlertDialog.Root>
		<AlertDialog.Trigger data-variant="destructive">Delete workspace</AlertDialog.Trigger>
		<AlertDialog.Backdrop />
		<AlertDialog.Content>
			<AlertDialog.Title>Delete workspace?</AlertDialog.Title>
			<AlertDialog.Description>This cannot be undone.</AlertDialog.Description>
			<AlertDialog.Close
				value="confirm"
				data-variant="destructive"
				data-agent-confirm="Permanently deletes the workspace"
				onclick={() => (deleted = true)}
			>
				Confirm delete
			</AlertDialog.Close>
		</AlertDialog.Content>
	</AlertDialog.Root>

	{#if deleted}
		<p data-testid="deleted-state">deleted</p>
	{/if}
</div>
