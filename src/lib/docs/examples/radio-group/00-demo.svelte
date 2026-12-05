<script lang="ts">
	import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
</script>

<RadioGroup.Root defaultValue="comfortable" aria-label="Display density">
	<label class="inline-flex items-center gap-2 text-sm">
		<RadioGroup.Item value="default"><RadioGroup.Indicator /></RadioGroup.Item>
		Default
	</label>
	<label class="inline-flex items-center gap-2 text-sm">
		<RadioGroup.Item value="comfortable"><RadioGroup.Indicator /></RadioGroup.Item>
		Comfortable
	</label>
	<label class="inline-flex items-center gap-2 text-sm">
		<RadioGroup.Item value="compact"><RadioGroup.Indicator /></RadioGroup.Item>
		Compact
	</label>
</RadioGroup.Root>
