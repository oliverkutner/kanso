<script module lang="ts">
	export const meta = {
		title: 'Title Only',
		description: 'A one-line notice: drop the description, the icon stays aligned.'
	};
</script>

<script lang="ts">
	import * as Alert from '#lib/components/ui/alert/index.js';
	import InfoIcon from '@lucide/svelte/icons/info';
</script>

<Alert.Root class="max-w-md">
	<InfoIcon aria-hidden="true" />
	<Alert.Title>Scheduled maintenance on Sunday, 02:00–03:00 UTC.</Alert.Title>
</Alert.Root>
