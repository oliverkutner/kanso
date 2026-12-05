<script module lang="ts">
	export const meta = {
		title: 'Status and Actions',
		description:
			'Cells hold any component: a Badge for status, an icon-only menu trigger for row actions.'
	};
</script>

<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import EllipsisIcon from '@lucide/svelte/icons/ellipsis';

	const deployments = [
		{ id: 'dpl_8f2a', branch: 'main', status: 'Ready', variant: 'success', age: '2m' },
		{ id: 'dpl_7c1e', branch: 'feat/search', status: 'Building', variant: 'secondary', age: '9m' },
		{ id: 'dpl_6b9d', branch: 'fix/auth', status: 'Failed', variant: 'destructive', age: '1h' }
	] as const;
</script>

<div class="w-full max-w-lg">
	<Table.Root>
		<Table.Header>
			<Table.Row>
				<Table.Head>Deployment</Table.Head>
				<Table.Head>Status</Table.Head>
				<Table.Head class="text-right">Age</Table.Head>
				<Table.Head class="w-12"><span class="sr-only">Actions</span></Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each deployments as d (d.id)}
				<Table.Row>
					<Table.Cell>
						<div class="flex flex-col">
							<span class="font-mono text-xs">{d.id}</span>
							<span class="text-xs text-muted-foreground">{d.branch}</span>
						</div>
					</Table.Cell>
					<Table.Cell><Badge data-variant={d.variant}>{d.status}</Badge></Table.Cell>
					<Table.Cell class="text-right text-muted-foreground tabular-nums">{d.age}</Table.Cell>
					<Table.Cell class="py-1 text-right">
						<DropdownMenu.Root>
							<DropdownMenu.Trigger
								data-variant="ghost"
								data-size="icon-sm"
								aria-label="Actions for {d.id}"
							>
								<EllipsisIcon aria-hidden="true" />
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="end">
								<DropdownMenu.Item value="logs">View logs</DropdownMenu.Item>
								<DropdownMenu.Item value="redeploy">Redeploy</DropdownMenu.Item>
								<DropdownMenu.Separator />
								<DropdownMenu.Item value="delete" data-variant="destructive">
									Delete
								</DropdownMenu.Item>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					</Table.Cell>
				</Table.Row>
			{/each}
		</Table.Body>
	</Table.Root>
</div>
