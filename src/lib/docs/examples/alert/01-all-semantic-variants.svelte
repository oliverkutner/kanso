<script module lang="ts">
	export const meta = {
		title: 'All Semantic Variants',
		description:
			'Default, success, warning and destructive, each checked for WCAG AA contrast in both themes.'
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
		<InfoIcon aria-hidden="true" />
		<Alert.Title>New release available</Alert.Title>
		<Alert.Description>Version 2.4 includes faster cold starts and team SSO.</Alert.Description>
	</Alert.Root>
	<Alert.Root data-variant="success">
		<CircleCheckIcon aria-hidden="true" />
		<Alert.Title>Payment method updated</Alert.Title>
		<Alert.Description>Your Visa ending in 4242 will be billed on the 1st.</Alert.Description>
	</Alert.Root>
	<Alert.Root data-variant="warning">
		<AlertTriangleIcon aria-hidden="true" />
		<Alert.Title>Approaching API rate limit</Alert.Title>
		<Alert.Description>You have used 88% of your monthly webhook quota.</Alert.Description>
	</Alert.Root>
	<Alert.Root data-variant="destructive">
		<AlertCircleIcon aria-hidden="true" />
		<Alert.Title>Session expired</Alert.Title>
		<Alert.Description>
			Please sign in again to continue editing billing settings.
		</Alert.Description>
	</Alert.Root>
</div>
