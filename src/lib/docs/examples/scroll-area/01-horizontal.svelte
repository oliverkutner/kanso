<script module lang="ts">
	export const meta = {
		title: 'Horizontal',
		description: 'A horizontal scrollbar for a row that is wider than its container.'
	};
</script>

<script lang="ts">
	import * as ScrollArea from '#lib/components/ui/scroll-area/index.js';

	const swatches = [
		{ name: 'Sand', color: '#e6d8bf' },
		{ name: 'Clay', color: '#c98b6b' },
		{ name: 'Rust', color: '#a4502f' },
		{ name: 'Moss', color: '#7d8b5a' },
		{ name: 'Sage', color: '#b5c2a3' },
		{ name: 'Fog', color: '#c9d1d6' },
		{ name: 'Slate', color: '#5b6b78' },
		{ name: 'Ink', color: '#2b2f36' }
	];
</script>

<ScrollArea.Root class="w-full max-w-sm">
	<ScrollArea.Viewport role="region" aria-label="Palette">
		<ScrollArea.Content class="flex w-max gap-3 p-0 pb-3">
			{#each swatches as swatch (swatch.name)}
				<figure class="m-0 flex w-24 flex-col gap-1.5">
					<div class="h-16 border border-border" style:background={swatch.color}></div>
					<figcaption class="text-xs text-muted-foreground">{swatch.name}</figcaption>
				</figure>
			{/each}
		</ScrollArea.Content>
	</ScrollArea.Viewport>
	<ScrollArea.Scrollbar orientation="horizontal">
		<ScrollArea.Thumb />
	</ScrollArea.Scrollbar>
</ScrollArea.Root>
