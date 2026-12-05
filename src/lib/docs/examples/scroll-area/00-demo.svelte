<script lang="ts">
	import * as ScrollArea from '#lib/components/ui/scroll-area/index.js';

	const releaseTags = [
		'v2.4.0 — Regional edge failover',
		'v2.3.2 — Fix invoice PDF timezone offset',
		'v2.3.1 — Passkey sign-in for Safari 18',
		'v2.3.0 — Team audit log export (CSV)',
		'v2.2.4 — Faster webhook retry backoff',
		'v2.2.3 — Dark mode print styles',
		'v2.2.2 — Custom domain DNS pre-check',
		'v2.2.1 — SSO SAML assertion clock skew'
	];
</script>

<ScrollArea.Root class="h-44 w-full max-w-md">
	<ScrollArea.Viewport role="region" aria-label="Release tags">
		<ScrollArea.Content class="divide-y divide-border p-0">
			{#each releaseTags as entry (entry)}
				<div class="px-4 py-2.5 text-sm text-foreground">{entry}</div>
			{/each}
		</ScrollArea.Content>
	</ScrollArea.Viewport>
	<ScrollArea.Scrollbar orientation="vertical">
		<ScrollArea.Thumb />
	</ScrollArea.Scrollbar>
</ScrollArea.Root>
