<script lang="ts">
	import * as SegmentedControl from '#lib/components/ui/segmented-control/index.js';
</script>

<SegmentedControl.Root aria-label="Billing interval" defaultValue="monthly">
	<SegmentedControl.Indicator />
	<SegmentedControl.Item value="monthly">Monthly</SegmentedControl.Item>
	<SegmentedControl.Item value="quarterly">Quarterly</SegmentedControl.Item>
	<SegmentedControl.Item value="yearly">Yearly</SegmentedControl.Item>
</SegmentedControl.Root>
