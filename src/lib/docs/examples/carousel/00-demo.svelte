<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Carousel from '#lib/components/ui/carousel/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';

	const slides = [
		{ title: 'Instant deploys', text: 'Push to main and ship an immutable build in seconds.' },
		{ title: 'Request tracing', text: 'Latency, logs and errors on one timeline.' },
		{
			title: 'Team permissions',
			text: 'SSO, scoped tokens and protected branches per environment.'
		}
	];
</script>

<Carousel.Root aria-label="Product highlights" class="max-w-sm">
	<Carousel.Viewport>
		<Carousel.Content>
			{#each slides as slide, i (slide.title)}
				<Carousel.Item>
					<Card.Root class="h-full">
						<Card.Header>
							<span class="font-mono text-xs text-muted-foreground">
								0{i + 1} / 0{slides.length}
							</span>
							<Card.Title>{slide.title}</Card.Title>
							<Card.Description>{slide.text}</Card.Description>
						</Card.Header>
					</Card.Root>
				</Carousel.Item>
			{/each}
		</Carousel.Content>
	</Carousel.Viewport>
	<div class="flex items-center justify-between gap-2">
		<Carousel.Previous aria-label="Previous slide">
			<ChevronLeftIcon aria-hidden="true" />
		</Carousel.Previous>
		<Carousel.IndicatorGroup aria-label="Choose a slide">
			{#snippet children({ pageCount })}
				{#each { length: pageCount ?? slides.length }, index (index)}
					<Carousel.Indicator page={index + 1} aria-label="Slide {index + 1}" />
				{/each}
			{/snippet}
		</Carousel.IndicatorGroup>
		<Carousel.Next aria-label="Next slide">
			<ChevronRightIcon aria-hidden="true" />
		</Carousel.Next>
	</div>
</Carousel.Root>
