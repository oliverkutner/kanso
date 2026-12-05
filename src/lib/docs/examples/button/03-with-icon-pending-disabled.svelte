<script module lang="ts">
	export const meta = {
		title: 'With Icon, Pending & Disabled',
		description: 'Built-in pending spinner and disabled styling without extra wrappers.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import DownloadIcon from '@lucide/svelte/icons/download';
</script>

<Button>
	<DownloadIcon aria-hidden="true" />
	Export CSV
</Button>
<Button data-variant="outline" pending>Saving changes...</Button>
<Button data-variant="outline" disabled>Disabled</Button>
