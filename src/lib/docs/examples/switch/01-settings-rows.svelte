<script module lang="ts">
	export const meta = {
		title: 'Settings rows',
		description:
			'Label and description on the left, Switch on the right, the whole row is the label.'
	};
</script>

<script lang="ts">
	import * as Switch from '#lib/components/ui/switch/index.js';
</script>

<div class="flex w-full max-w-sm flex-col divide-y divide-border rounded-lg border border-border">
	<label class="flex items-center justify-between gap-4 p-4">
		<span class="flex flex-col gap-0.5">
			<span class="text-sm font-medium">Marketing emails</span>
			<span class="text-sm text-muted-foreground">Product news and tips, monthly.</span>
		</span>
		<Switch.Root>
			<Switch.Thumb />
		</Switch.Root>
	</label>
	<label class="flex items-center justify-between gap-4 p-4">
		<span class="flex flex-col gap-0.5">
			<span class="text-sm font-medium">Security alerts</span>
			<span class="text-sm text-muted-foreground">Required for your account.</span>
		</span>
		<Switch.Root defaultChecked disabled>
			<Switch.Thumb />
		</Switch.Root>
	</label>
</div>
