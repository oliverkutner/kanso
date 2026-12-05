<script module lang="ts">
	export const meta = {
		title: 'Several per View',
		description:
			'--carousel-per-view sets how many slides show (two, then three from sm up); slidesPerPage="auto" pages by what fits.'
	};
</script>

<script lang="ts">
	import * as Carousel from '#lib/components/ui/carousel/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
</script>

<Carousel.Root
	aria-label="Collections"
	slidesPerPage="auto"
	class="max-w-lg [--carousel-per-view:2] sm:[--carousel-per-view:3]"
>
	<Carousel.Viewport>
		<Carousel.Content>
			{#each [1, 2, 3, 4, 5, 6] as n (n)}
				<Carousel.Item>
					<div
						class="flex aspect-square items-center justify-center rounded-md border border-border bg-card font-mono text-2xl font-semibold"
					>
						0{n}
					</div>
				</Carousel.Item>
			{/each}
		</Carousel.Content>
	</Carousel.Viewport>
	<div class="flex items-center justify-between gap-2">
		<Carousel.Previous aria-label="Previous page">
			<ChevronLeftIcon aria-hidden="true" />
		</Carousel.Previous>
		<Carousel.IndicatorGroup aria-label="Choose a page">
			{#snippet children({ pageCount })}
				{#each { length: pageCount ?? 2 }, index (index)}
					<Carousel.Indicator page={index + 1} aria-label="Page {index + 1}" />
				{/each}
			{/snippet}
		</Carousel.IndicatorGroup>
		<Carousel.Next aria-label="Next page">
			<ChevronRightIcon aria-hidden="true" />
		</Carousel.Next>
	</div>
</Carousel.Root>
