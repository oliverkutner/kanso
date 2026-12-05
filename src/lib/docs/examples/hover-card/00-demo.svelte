<script lang="ts">
	import * as HoverCard from '#lib/components/ui/hover-card/index.js';
</script>

<HoverCard.Root>
	<HoverCard.Trigger href="https://svelte.dev" target="_blank" rel="external noreferrer">
		@sveltejs
	</HoverCard.Trigger>
	<HoverCard.Content>
		<div class="flex flex-col gap-1">
			<p class="font-semibold text-foreground">@sveltejs</p>
			<p class="text-xs text-muted-foreground">
				Web development for the rest of us — compiled reactive UI framework.
			</p>
			<p class="pt-1 text-xs text-muted-foreground">Joined December 2021</p>
		</div>
	</HoverCard.Content>
</HoverCard.Root>
