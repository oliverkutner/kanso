<script module lang="ts">
	export const meta = {
		title: 'Compact Size (data-size="sm")',
		description: 'Tighter padding for sidebars, billing summaries, and metric tiles.'
	};
</script>

<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root data-size="sm" class="w-full max-w-sm">
	<Card.Header>
		<div class="flex items-center justify-between gap-2">
			<Card.Title>Pro Plan</Card.Title>
			<Badge data-variant="secondary">$20 / mo</Badge>
		</div>
		<Card.Description>Unlimited projects, preview builds, and team roles.</Card.Description>
	</Card.Header>
	<Card.Footer>
		<Button data-variant="outline" data-size="sm" class="w-full">Manage billing</Button>
	</Card.Footer>
</Card.Root>
