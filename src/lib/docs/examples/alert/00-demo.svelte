<script lang="ts">
	import * as Alert from '#lib/components/ui/alert/index.js';
	import AlertCircleIcon from '@lucide/svelte/icons/alert-circle';
	import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
</script>

<div class="flex w-full max-w-md flex-col gap-3">
	<Alert.Root data-variant="success">
		<div class="flex items-start gap-2.5">
			<CircleCheckIcon class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
			<div>
				<Alert.Title>Payment method updated</Alert.Title>
				<Alert.Description>
					Your Visa ending in 4242 will be billed on the 1st of each month.
				</Alert.Description>
			</div>
		</div>
	</Alert.Root>
	<Alert.Root data-variant="destructive">
		<div class="flex items-start gap-2.5">
			<AlertCircleIcon class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
			<div>
				<Alert.Title>Session expired</Alert.Title>
				<Alert.Description>Please sign in again to save your workspace changes.</Alert.Description>
			</div>
		</div>
	</Alert.Root>
</div>
