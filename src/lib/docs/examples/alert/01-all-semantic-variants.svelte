<script module lang="ts">
	export const meta = {
		title: 'All Semantic Variants',
		description:
			'default, success, warning, and destructive checked for WCAG AA contrast in both themes.'
	};
</script>

<script lang="ts">
	import * as Alert from '#lib/components/ui/alert/index.js';
	import AlertCircleIcon from '@lucide/svelte/icons/alert-circle';
	import AlertTriangleIcon from '@lucide/svelte/icons/alert-triangle';
	import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
	import InfoIcon from '@lucide/svelte/icons/info';
</script>

<div class="flex w-full max-w-md flex-col gap-3">
	<Alert.Root>
		<div class="flex items-start gap-2.5">
			<InfoIcon class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
			<div>
				<Alert.Title>New release available</Alert.Title>
				<Alert.Description>Version 2.4 includes faster cold starts and team SSO.</Alert.Description>
			</div>
		</div>
	</Alert.Root>
	<Alert.Root data-variant="success">
		<div class="flex items-start gap-2.5">
			<CircleCheckIcon class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
			<div>
				<Alert.Title>Payment method updated</Alert.Title>
				<Alert.Description>Your Visa ending in 4242 will be billed on the 1st.</Alert.Description>
			</div>
		</div>
	</Alert.Root>
	<Alert.Root data-variant="warning">
		<div class="flex items-start gap-2.5">
			<AlertTriangleIcon class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
			<div>
				<Alert.Title>Approaching API rate limit</Alert.Title>
				<Alert.Description>You have used 88% of your monthly webhook quota.</Alert.Description>
			</div>
		</div>
	</Alert.Root>
	<Alert.Root data-variant="destructive">
		<div class="flex items-start gap-2.5">
			<AlertCircleIcon class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
			<div>
				<Alert.Title>Session expired</Alert.Title>
				<Alert.Description>
					Please sign in again to continue editing billing settings.
				</Alert.Description>
			</div>
		</div>
	</Alert.Root>
</div>
