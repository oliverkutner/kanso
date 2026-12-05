<script module lang="ts">
	export const meta = {
		title: 'In buttons and badges',
		description: 'Button has a pending prop; elsewhere, place Spinner next to the text.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex flex-wrap items-center gap-3">
	<Button pending>Deploying…</Button>
	<Button data-variant="outline" disabled>
		<Spinner data-size="sm" label="Loading" />
		Loading
	</Button>
	<Badge data-variant="secondary">
		<Spinner data-size="sm" label="Syncing" />
		Syncing
	</Badge>
</div>
