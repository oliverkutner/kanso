<script module lang="ts">
	export const meta = {
		title: 'Types',
		description:
			'toast() plus .success, .info, .warning, .error and .loading. Each type sets data-type, which the CSS turns into its icon and tone.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';
</script>

<div class="flex flex-wrap justify-center gap-2">
	<Button data-variant="outline" onclick={() => Toast.toast('Event saved')}>Default</Button>
	<Button data-variant="outline" onclick={() => Toast.toast.success('Deployment ready')}>
		Success
	</Button>
	<Button data-variant="outline" onclick={() => Toast.toast.info('New version available')}>
		Info
	</Button>
	<Button data-variant="outline" onclick={() => Toast.toast.warning('Usage at 90% of limit')}>
		Warning
	</Button>
	<Button data-variant="outline" onclick={() => Toast.toast.error('Build failed')}>Error</Button>
	<Button data-variant="outline" onclick={() => Toast.toast.loading('Uploading…')}>Loading</Button>
</div>
