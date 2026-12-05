<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Select from '#lib/components/ui/select/index.js';

	const roleItems = [
		{ value: 'viewer', label: 'Viewer' },
		{ value: 'editor', label: 'Editor' },
		{ value: 'admin', label: 'Admin' }
	];
</script>

<div class="w-full max-w-xs">
	<Field.Root name="role">
		<Field.Label>Member role</Field.Label>
		<Select.Root items={roleItems} defaultValue="editor">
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
</div>
