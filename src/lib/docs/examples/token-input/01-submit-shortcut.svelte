<script module lang="ts">
	export const meta = {
		title: 'Submit Shortcut',
		description: 'Enter sends, Shift+Enter adds a line: the prompt box pattern.'
	};
</script>

<script lang="ts">
	import * as TokenInput from '#lib/components/ui/token-input/index.js';

	let sent = $state('');
</script>

<div class="flex w-full max-w-md flex-col gap-2">
	<TokenInput.Root
		submitShortcut="enter"
		onSubmit={(value) => {
			sent = value.map((part) => (typeof part === 'string' ? part : `[${part.label}]`)).join('');
		}}
	>
		<TokenInput.Editor aria-label="Message" placeholder="Ask anything, press Enter to send" />
	</TokenInput.Root>
	<p class="m-0 text-xs text-muted-foreground" aria-live="polite">
		{sent ? `Sent: ${sent}` : 'Nothing sent yet.'}
	</p>
</div>
