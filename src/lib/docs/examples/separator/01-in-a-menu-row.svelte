<script module lang="ts">
	export const meta = {
		title: 'Vertical in a toolbar row',
		description:
			'A vertical Separator stretches to the row height. Inset it with my-* margins; a fixed h-* stops the stretch and pins the line to the top.'
	};
</script>

<script lang="ts">
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex h-9 items-center gap-1 rounded-md border border-border px-1">
	<Button data-variant="ghost" data-size="sm">Cut</Button>
	<Button data-variant="ghost" data-size="sm">Copy</Button>
	<Separator orientation="vertical" class="mx-1 my-1.5" />
	<Button data-variant="ghost" data-size="sm">Paste</Button>
</div>
