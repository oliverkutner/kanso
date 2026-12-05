<script module lang="ts">
	export const meta = {
		title: 'Autoplay with Pause Control',
		description: 'Accessible Carousel.PlayToggle lets users pause looping slides.'
	};
</script>

<script lang="ts">
	import * as Carousel from '#lib/components/ui/carousel/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
</script>

<Carousel.Root aria-label="Customer highlights" autoplay={4000} loop class="max-w-md">
	<Carousel.Viewport>
		<Carousel.Content>
			<Carousel.Item>
				<p class="text-sm font-medium text-foreground">“Cut our checkout drop-off by 18%.”</p>
				<p class="mt-1 text-xs text-muted-foreground">Maya Lin · Head of Product, Northstar</p>
			</Carousel.Item>
			<Carousel.Item>
				<p class="text-sm font-medium text-foreground">
					“Every form works by keyboard on day one.”
				</p>
				<p class="mt-1 text-xs text-muted-foreground">David Park · Staff Engineer, Harbor</p>
			</Carousel.Item>
		</Carousel.Content>
	</Carousel.Viewport>
	<div class="flex items-center justify-between gap-2">
		<div class="flex items-center gap-1.5">
			<Carousel.Previous aria-label="Previous quote">
				<ChevronLeftIcon aria-hidden="true" />
			</Carousel.Previous>
			<Carousel.Next aria-label="Next quote">
				<ChevronRightIcon aria-hidden="true" />
			</Carousel.Next>
		</div>
		<Carousel.PlayToggle>
			{#snippet children({ playing })}
				{playing ? 'Pause' : 'Play'}
			{/snippet}
		</Carousel.PlayToggle>
	</div>
</Carousel.Root>
