<script module lang="ts">
	export const meta = {
		title: 'Notification Preferences Card',
		description: 'Combine Card parts with Switch, badges, and status rows.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Switch from '#lib/components/ui/switch/index.js';
	import BellIcon from '@lucide/svelte/icons/bell';
	import MailCheckIcon from '@lucide/svelte/icons/mail-check';
</script>

<Card.Root class="w-full max-w-sm">
	<Card.Header>
		<Card.Title>Notifications</Card.Title>
		<Card.Description>Choose what you want to be notified about.</Card.Description>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		<div class="flex items-center justify-between gap-4 border border-border p-3">
			<div class="flex items-center gap-3">
				<BellIcon class="h-4 w-4 text-muted-foreground" aria-hidden="true" />
				<div class="flex flex-col">
					<span class="text-sm font-medium">Push notifications</span>
					<span class="text-xs text-muted-foreground">Send alerts to your device.</span>
				</div>
			</div>
			<Switch.Root defaultChecked aria-label="Push notifications">
				<Switch.Thumb />
			</Switch.Root>
		</div>
		<div class="flex items-start gap-3 text-sm">
			<span class="mt-1.5 h-2 w-2 shrink-0 bg-foreground"></span>
			<div class="flex flex-col gap-0.5">
				<p class="font-medium">Your invoice #1042 is paid</p>
				<p class="text-xs text-muted-foreground">2 hours ago</p>
			</div>
		</div>
	</Card.Content>
	<Card.Footer>
		<Button class="w-full">
			<MailCheckIcon aria-hidden="true" />
			Mark all as read
		</Button>
	</Card.Footer>
</Card.Root>
