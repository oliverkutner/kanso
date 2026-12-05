<script module lang="ts">
	export const meta = {
		title: 'Variants',
		description: 'Six visual treatments controlled by data-variant.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button>Default</Button>
<Button data-variant="outline">Outline</Button>
<Button data-variant="secondary">Secondary</Button>
<Button data-variant="ghost">Ghost</Button>
<Button data-variant="destructive">Destructive</Button>
<Button data-variant="link">Link</Button>
