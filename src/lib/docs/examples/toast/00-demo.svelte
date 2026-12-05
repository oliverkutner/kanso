<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';
</script>

<div class="flex flex-wrap gap-2">
	<Button
		onclick={() =>
			Toast.toast('Event has been created', {
				description: 'Sunday, December 03, 2026 at 9:00 AM',
				action: { label: 'Undo', onAction: () => Toast.toast.info('Event removed') }
			})}
	>
		Add to calendar
	</Button>
	<Button data-variant="outline" onclick={() => Toast.toast.success('Copied invite link')}>
		Success
	</Button>
	<Button data-variant="destructive" onclick={() => Toast.toast.error('Unable to save changes')}>
		Error
	</Button>
</div>
