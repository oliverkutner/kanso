<script module lang="ts">
	export const meta = {
		title: 'Promise',
		description:
			'toast.promise shows a loading toast and swaps it for success or error when the promise settles.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';

	function deploy() {
		return new Promise<string>((resolve) => setTimeout(() => resolve('kanso.dev'), 1500));
	}
</script>

<Button
	onclick={() =>
		Toast.toast.promise(deploy(), {
			loading: 'Deploying…',
			success: (url) => `Deployed to ${url}`,
			error: 'Deployment failed'
		})}
>
	Deploy
</Button>
