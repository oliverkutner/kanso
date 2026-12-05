<script module lang="ts">
	export const meta = {
		title: 'Inside buttons and tooltips',
		description: 'Kbd inherits the surrounding size, so it reads correctly in a button or a hint.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import { Kbd } from '#lib/components/ui/kbd/index.js';
</script>

<div class="flex flex-wrap items-center gap-3">
	<Button data-variant="outline">
		Search
		<Kbd>⌘K</Kbd>
	</Button>
	<p class="text-sm text-muted-foreground">
		Press <Kbd>Shift</Kbd> + <Kbd>?</Kbd> for all shortcuts.
	</p>
</div>
