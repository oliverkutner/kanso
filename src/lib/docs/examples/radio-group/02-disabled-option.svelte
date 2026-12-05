<script module lang="ts">
	export const meta = {
		title: 'Disabled Option',
		description: 'Arrow keys skip a disabled radio; the rest of the group still works.'
	};
</script>

<script lang="ts">
	import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
</script>

<RadioGroup.Root defaultValue="daily" aria-label="Backup frequency">
	<label class="inline-flex items-center gap-2 text-sm text-muted-foreground">
		<RadioGroup.Item value="hourly" disabled><RadioGroup.Indicator /></RadioGroup.Item>
		Hourly (Pro plan)
	</label>
	<label class="inline-flex items-center gap-2 text-sm">
		<RadioGroup.Item value="daily"><RadioGroup.Indicator /></RadioGroup.Item>
		Daily
	</label>
	<label class="inline-flex items-center gap-2 text-sm">
		<RadioGroup.Item value="weekly"><RadioGroup.Indicator /></RadioGroup.Item>
		Weekly
	</label>
</RadioGroup.Root>
