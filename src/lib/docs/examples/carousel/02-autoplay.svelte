<script module lang="ts">
	export const meta = {
		title: 'Autoplay',
		description:
			'defaultPlaying rotates every interval. It pauses on hover and stops for good once focus moves in; the toggle restarts it.'
	};
</script>

<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Carousel from '#lib/components/ui/carousel/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import PauseIcon from '@lucide/svelte/icons/pause';
	import PlayIcon from '@lucide/svelte/icons/play';

	const quotes = [
		{ quote: 'Cut our checkout drop-off by 18%.', who: 'Maya Lin, Northstar' },
		{ quote: 'Every form works by keyboard on day one.', who: 'David Park, Harbor' },
		{ quote: 'Our bundle shrank by a third.', who: 'Ana Ruiz, Fieldnote' }
	];
</script>

<Carousel.Root aria-label="Customer quotes" defaultPlaying interval={4000} loop class="max-w-sm">
	<Carousel.Viewport>
		<Carousel.Content>
			{#each quotes as q (q.who)}
				<Carousel.Item>
					<Card.Root class="h-full">
						<Card.Header>
							<Card.Title>“{q.quote}”</Card.Title>
							<Card.Description>{q.who}</Card.Description>
						</Card.Header>
					</Card.Root>
				</Carousel.Item>
			{/each}
		</Carousel.Content>
	</Carousel.Viewport>
	<div class="flex items-center justify-between gap-2">
		<Carousel.PlayToggle>
			{#snippet children({ playing })}
				{#if playing}
					<PauseIcon aria-hidden="true" /> Pause
				{:else}
					<PlayIcon aria-hidden="true" /> Play
				{/if}
			{/snippet}
		</Carousel.PlayToggle>
		<div class="flex items-center gap-2">
			<Carousel.Previous aria-label="Previous quote">
				<ChevronLeftIcon aria-hidden="true" />
			</Carousel.Previous>
			<Carousel.Next aria-label="Next quote">
				<ChevronRightIcon aria-hidden="true" />
			</Carousel.Next>
		</div>
	</div>
</Carousel.Root>
