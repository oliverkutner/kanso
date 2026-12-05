<script module lang="ts">
	export const meta = {
		title: 'With Action',
		description: 'Actions go after the description and line up with the text, not the icon.'
	};
</script>

<script lang="ts">
	import * as Alert from '#lib/components/ui/alert/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import AlertTriangleIcon from '@lucide/svelte/icons/alert-triangle';
</script>

<Alert.Root data-variant="warning" class="max-w-md">
	<AlertTriangleIcon aria-hidden="true" />
	<Alert.Title>Your trial ends in 3 days</Alert.Title>
	<Alert.Description>Add a payment method to keep your projects and team seats.</Alert.Description>
	<div class="mt-2 flex flex-wrap gap-2">
		<Button data-size="sm">Add payment method</Button>
		<Button data-variant="ghost" data-size="sm">Remind me later</Button>
	</div>
</Alert.Root>
