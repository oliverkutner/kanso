<script lang="ts">
	import * as Carousel from '#lib/components/ui/carousel/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
</script>

<Carousel.Root aria-label="Product showcase" class="max-w-md">
	<Carousel.Viewport>
		<Carousel.Content>
			<Carousel.Item class="flex flex-col gap-2">
				<span class="font-mono text-xs text-muted-foreground">01 / 03</span>
				<p class="text-base font-semibold text-foreground">Instant global deployments</p>
				<p class="text-sm text-muted-foreground">
					Push to main and ship immutable builds to 35 edge regions in under 10 seconds.
				</p>
			</Carousel.Item>
			<Carousel.Item class="flex flex-col gap-2">
				<span class="font-mono text-xs text-muted-foreground">02 / 03</span>
				<p class="text-base font-semibold text-foreground">Real-time request tracing</p>
				<p class="text-sm text-muted-foreground">
					Inspect latency waterfalls, logs, and errors from a single unified timeline.
				</p>
			</Carousel.Item>
			<Carousel.Item class="flex flex-col gap-2">
				<span class="font-mono text-xs text-muted-foreground">03 / 03</span>
				<p class="text-base font-semibold text-foreground">Granular team permissions</p>
				<p class="text-sm text-muted-foreground">
					Configure SAML SSO, scoped API tokens, and branch protection rules per environment.
				</p>
			</Carousel.Item>
		</Carousel.Content>
	</Carousel.Viewport>
	<div class="flex items-center justify-between gap-2">
		<Carousel.Previous aria-label="Previous slide">
			<ChevronLeftIcon aria-hidden="true" />
		</Carousel.Previous>
		<Carousel.IndicatorGroup>
			{#snippet children({ pageCount })}
				{#each Array.from({ length: pageCount ?? 0 }, (_, i) => i) as index (index)}
					<Carousel.Indicator {index} />
				{/each}
			{/snippet}
		</Carousel.IndicatorGroup>
		<Carousel.Next aria-label="Next slide">
			<ChevronRightIcon aria-hidden="true" />
		</Carousel.Next>
	</div>
</Carousel.Root>
