<script module lang="ts">
	export const meta = {
		title: 'Profile Card',
		description:
			'A richer preview with an avatar; delay keeps it from flashing on a passing cursor.'
	};
</script>

<script lang="ts">
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import * as HoverCard from '#lib/components/ui/hover-card/index.js';
	import CalendarIcon from '@lucide/svelte/icons/calendar';
</script>

<p class="text-sm text-muted-foreground">
	Reviewed by
	<HoverCard.Root delay={300}>
		<HoverCard.Trigger href="https://github.com/ada" class="font-medium text-foreground">
			@ada
		</HoverCard.Trigger>
		<HoverCard.Content class="w-72">
			<div class="flex gap-3">
				<Avatar.Root role="img" aria-label="Ada Lovelace">
					<Avatar.Fallback>AL</Avatar.Fallback>
				</Avatar.Root>
				<div class="flex flex-col gap-1">
					<p class="m-0 text-sm font-semibold text-foreground">Ada Lovelace</p>
					<p class="m-0 text-xs text-muted-foreground">Staff engineer, compilers team.</p>
					<p class="m-0 flex items-center gap-1 pt-1 text-xs text-muted-foreground">
						<CalendarIcon class="size-3" aria-hidden="true" />
						Joined March 2019
					</p>
				</div>
			</div>
		</HoverCard.Content>
	</HoverCard.Root>
	two hours ago.
</p>
