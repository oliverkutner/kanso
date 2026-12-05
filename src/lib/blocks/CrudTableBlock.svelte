<script lang="ts">
	import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import * as Select from '#lib/components/ui/select/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';
	import PlusIcon from '@lucide/svelte/icons/plus';
	import Trash2Icon from '@lucide/svelte/icons/trash-2';

	interface Workspace {
		id: string;
		name: string;
		region: string;
		status: 'Active' | 'Paused';
	}

	let workspaces = $state<Workspace[]>([
		{ id: 'ws-1', name: 'Osaka Core', region: 'ap-northeast-1', status: 'Active' },
		{ id: 'ws-2', name: 'Zurich Edge', region: 'eu-central-1', status: 'Active' },
		{ id: 'ws-3', name: 'Staging Lab', region: 'us-east-1', status: 'Paused' }
	]);

	let search = $state('');
	let statusFilter = $state('all');
	let createOpen = $state(false);
	let newName = $state('');
	let newRegion = $state('ap-northeast-1');

	const statusItems = [
		{ value: 'all', label: 'All statuses' },
		{ value: 'Active', label: 'Active' },
		{ value: 'Paused', label: 'Paused' }
	];

	const regionItems = [
		{ value: 'ap-northeast-1', label: 'Tokyo (ap-northeast-1)' },
		{ value: 'eu-central-1', label: 'Zurich (eu-central-1)' },
		{ value: 'us-east-1', label: 'Virginia (us-east-1)' }
	];

	const filtered = $derived(
		workspaces.filter((ws) => {
			const matchesStatus = statusFilter === 'all' || ws.status === statusFilter;
			const q = search.trim().toLowerCase();
			const matchesQuery =
				q === '' || ws.name.toLowerCase().includes(q) || ws.region.toLowerCase().includes(q);
			return matchesStatus && matchesQuery;
		})
	);

	function createWorkspace(event: SubmitEvent) {
		event.preventDefault();
		const trimmed = newName.trim();
		if (!trimmed) return;

		workspaces = [
			...workspaces,
			{ id: `ws-${Date.now()}`, name: trimmed, region: newRegion, status: 'Active' }
		];
		newName = '';
		createOpen = false;
		Toast.toast.success(`Created workspace "${trimmed}"`);
	}

	function deleteWorkspace(id: string, name: string) {
		workspaces = workspaces.filter((ws) => ws.id !== id);
		Toast.toast.info(`Deleted workspace "${name}"`);
	}
</script>

<Card.Root>
	<Card.Header class="gap-4">
		<div class="flex flex-wrap items-start justify-between gap-4">
			<div class="flex flex-col gap-1">
				<Card.Title>Workspaces</Card.Title>
				<Card.Description>
					Filterable CRUD table with uniquely labeled rows and data-agent-confirm destructive
					guards.
				</Card.Description>
			</div>

			<Dialog.Root bind:open={createOpen}>
				<Dialog.Trigger data-variant="default" data-size="sm">
					<PlusIcon class="h-3.5 w-3.5" aria-hidden="true" />
					<span>New workspace</span>
				</Dialog.Trigger>
				<Dialog.Backdrop />
				<Dialog.Content>
					<div class="flex flex-col gap-1.5">
						<Dialog.Title>Create workspace</Dialog.Title>
						<Dialog.Description>
							Provision an isolated monochrome design workspace.
						</Dialog.Description>
					</div>

					<form onsubmit={createWorkspace} class="flex flex-col gap-4">
						<Field.Root name="workspace-name">
							<Field.Label>Workspace name</Field.Label>
							<Input.Root bind:value={newName} required placeholder="Tokyo Edge" />
						</Field.Root>

						<Field.Root name="workspace-region">
							<Field.Label>Region</Field.Label>
							<Select.Root items={regionItems} bind:value={newRegion}>
								<Select.Trigger>
									<Select.Value />
								</Select.Trigger>
								<Select.Content>
									{#each regionItems as item (item.value)}
										<Select.Item value={item.value}>
											{item.label}
											<Select.ItemIndicator />
										</Select.Item>
									{/each}
								</Select.Content>
							</Select.Root>
						</Field.Root>

						<div class="flex justify-end gap-2 pt-2">
							<Dialog.Close data-variant="outline">Cancel</Dialog.Close>
							<ActionButton type="submit">Save workspace</ActionButton>
						</div>
					</form>
				</Dialog.Content>
			</Dialog.Root>
		</div>

		<div class="flex flex-wrap items-center gap-3">
			<div class="min-w-48 flex-1">
				<Input.Root
					bind:value={search}
					aria-label="Filter workspaces"
					placeholder="Search by name or region..."
				/>
			</div>
			<div class="w-44">
				<Select.Root items={statusItems} bind:value={statusFilter}>
					<Select.Trigger aria-label="Status filter">
						<Select.Value />
					</Select.Trigger>
					<Select.Content>
						{#each statusItems as item (item.value)}
							<Select.Item value={item.value}>
								{item.label}
								<Select.ItemIndicator />
							</Select.Item>
						{/each}
					</Select.Content>
				</Select.Root>
			</div>
		</div>
	</Card.Header>

	<Card.Content>
		<Table.Root>
			<Table.Header>
				<Table.Row>
					<Table.Head>Workspace</Table.Head>
					<Table.Head>Region</Table.Head>
					<Table.Head>Status</Table.Head>
					<Table.Head class="text-right">Action</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each filtered as ws (ws.id)}
					<Table.Row>
						<Table.Cell class="font-medium">{ws.name}</Table.Cell>
						<Table.Cell class="font-mono text-xs text-muted-foreground">{ws.region}</Table.Cell>
						<Table.Cell>
							<Badge data-variant={ws.status === 'Active' ? 'default' : 'secondary'}>
								{ws.status}
							</Badge>
						</Table.Cell>
						<Table.Cell class="text-right">
							<AlertDialog.Root>
								<AlertDialog.Trigger
									data-variant="ghost"
									data-size="sm"
									aria-label="Delete {ws.name}"
									class="h-7 px-2 text-muted-foreground hover:text-destructive"
								>
									<Trash2Icon class="h-3.5 w-3.5" aria-hidden="true" />
								</AlertDialog.Trigger>
								<AlertDialog.Backdrop />
								<AlertDialog.Content>
									<div class="flex flex-col gap-1.5">
										<AlertDialog.Title>Delete {ws.name}?</AlertDialog.Title>
										<AlertDialog.Description>
											This permanently deletes {ws.name} ({ws.region}). Protected by
											data-agent-confirm.
										</AlertDialog.Description>
									</div>
									<div class="flex justify-end gap-2">
										<AlertDialog.Close data-variant="outline">Cancel</AlertDialog.Close>
										<AlertDialog.Close
											value="confirm"
											data-variant="destructive"
											data-agent-confirm="Permanently deletes workspace {ws.name}"
											onclick={() => deleteWorkspace(ws.id, ws.name)}
										>
											Delete forever
										</AlertDialog.Close>
									</div>
								</AlertDialog.Content>
							</AlertDialog.Root>
						</Table.Cell>
					</Table.Row>
				{:else}
					<Table.Row>
						<Table.Cell colspan={4} class="py-8 text-center text-muted-foreground">
							No workspaces match your filter.
						</Table.Cell>
					</Table.Row>
				{/each}
			</Table.Body>
		</Table.Root>
	</Card.Content>
</Card.Root>
