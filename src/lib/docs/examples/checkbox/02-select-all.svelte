<script module lang="ts">
	export const meta = {
		title: 'Select All',
		description: 'A parent checkbox checks the group and shows the mixed state in between.'
	};
</script>

<script lang="ts">
	import * as Checkbox from '#lib/components/ui/checkbox/index.js';

	const columns = ['Status', 'Owner', 'Due date', 'Priority'];
</script>

<Checkbox.Group
	defaultValue={['Status', 'Owner']}
	allValues={columns}
	aria-label="Visible columns"
	class="flex flex-col gap-2"
>
	<label class="inline-flex items-center gap-2 text-sm font-medium">
		<Checkbox.Root parent>
			<Checkbox.Indicator />
		</Checkbox.Root>
		All columns
	</label>
	<div class="flex flex-col gap-2 ps-6">
		{#each columns as column (column)}
			<label class="inline-flex items-center gap-2 text-sm">
				<Checkbox.Root value={column}>
					<Checkbox.Indicator />
				</Checkbox.Root>
				{column}
			</label>
		{/each}
	</div>
</Checkbox.Group>
