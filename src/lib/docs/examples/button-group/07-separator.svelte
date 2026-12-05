<script module lang="ts">
	export const meta = {
		title: 'Separator',
		description: 'Borderless variants need ButtonGroup.Separator to show where one action ends.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
</script>

<ButtonGroup.Root aria-label="Clipboard">
	<Button data-variant="secondary" data-size="sm">Copy</Button>
	<ButtonGroup.Separator />
	<Button data-variant="secondary" data-size="sm">Paste</Button>
</ButtonGroup.Root>
