<script module lang="ts">
	export const meta = {
		title: 'Multi-Item Strip',
		description: 'Override Carousel.Item width with Tailwind basis-1/2 / sm:basis-1/3 utilities.'
	};
</script>

<script lang="ts">
	import * as Carousel from '#lib/components/ui/carousel/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
</script>

<Carousel.Root aria-label="Featured collections" class="max-w-lg">
	<Carousel.Viewport>
		<Carousel.Content class="gap-3 p-3">
			{#each [1, 2, 3, 4, 5] as num (num)}
				<Carousel.Item class="basis-1/2 border border-border bg-background p-6 sm:basis-1/3">
					<div class="flex aspect-square items-center justify-center">
						<span class="font-mono text-2xl font-semibold">0{num}</span>
					</div>
				</Carousel.Item>
			{/each}
		</Carousel.Content>
	</Carousel.Viewport>
	<div class="flex items-center justify-between gap-2">
		<Carousel.Previous aria-label="Previous items">
			<ChevronLeftIcon aria-hidden="true" />
		</Carousel.Previous>
		<Carousel.Next aria-label="Next items">
			<ChevronRightIcon aria-hidden="true" />
		</Carousel.Next>
	</div>
</Carousel.Root>
