<script module lang="ts">
	export const meta = {
		title: 'Shipping Method Cards',
		description: 'Pair RadioGroup.Item with pricing metadata for checkout flows.'
	};
</script>

<script lang="ts">
	import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
</script>

<RadioGroup.Root defaultValue="standard" aria-label="Shipping method" class="w-full max-w-sm">
	<label
		class="flex cursor-pointer items-center justify-between gap-3 border border-border bg-background p-3.5"
	>
		<span class="inline-flex items-center gap-2.5 text-sm font-medium">
			<RadioGroup.Item value="standard"><RadioGroup.Indicator /></RadioGroup.Item>
			Standard (4–6 business days)
		</span>
		<span class="font-mono text-xs text-muted-foreground">Free</span>
	</label>
	<label
		class="flex cursor-pointer items-center justify-between gap-3 border border-border bg-background p-3.5"
	>
		<span class="inline-flex items-center gap-2.5 text-sm font-medium">
			<RadioGroup.Item value="express"><RadioGroup.Indicator /></RadioGroup.Item>
			Express (2 business days)
		</span>
		<span class="font-mono text-xs text-muted-foreground">$14</span>
	</label>
</RadioGroup.Root>
