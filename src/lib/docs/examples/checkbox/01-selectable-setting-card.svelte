<script module lang="ts">
	export const meta = {
		title: 'Selectable Setting Card',
		description: 'Wrap Checkbox.Root inside a full-width bordered label for clear hit targets.'
	};
</script>

<script lang="ts">
	import * as Checkbox from '#lib/components/ui/checkbox/index.js';
</script>

<label
	class="flex w-full max-w-sm cursor-pointer items-start gap-3 border border-border bg-background p-4 hover:bg-muted/50"
>
	<Checkbox.Root defaultChecked class="mt-0.5">
		<Checkbox.Indicator />
	</Checkbox.Root>
	<div class="flex flex-col gap-0.5">
		<span class="text-sm font-medium">Enable automatic backups</span>
		<span class="text-xs text-muted-foreground">
			Daily encrypted snapshots retained for 30 days.
		</span>
	</div>
</label>
