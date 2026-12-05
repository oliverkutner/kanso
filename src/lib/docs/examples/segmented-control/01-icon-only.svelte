<script module lang="ts">
	export const meta = {
		title: 'Icon Only',
		description: 'A view switcher: icons need an aria-label on each item.'
	};
</script>

<script lang="ts">
	import * as SegmentedControl from '#lib/components/ui/segmented-control/index.js';
	import LayoutGridIcon from '@lucide/svelte/icons/layout-grid';
	import ListIcon from '@lucide/svelte/icons/list';
	import TableIcon from '@lucide/svelte/icons/table-2';
</script>

<SegmentedControl.Root aria-label="View" defaultValue="grid">
	<SegmentedControl.Indicator />
	<SegmentedControl.Item value="list" aria-label="List view">
		<ListIcon aria-hidden="true" />
	</SegmentedControl.Item>
	<SegmentedControl.Item value="grid" aria-label="Grid view">
		<LayoutGridIcon aria-hidden="true" />
	</SegmentedControl.Item>
	<SegmentedControl.Item value="table" aria-label="Table view">
		<TableIcon aria-hidden="true" />
	</SegmentedControl.Item>
</SegmentedControl.Root>
