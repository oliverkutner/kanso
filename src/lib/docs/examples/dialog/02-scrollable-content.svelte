<script module lang="ts">
	export const meta = {
		title: 'Scrollable Content',
		description: 'Only the middle scrolls: the title and actions stay in view on short screens.'
	};
</script>

<script lang="ts">
	import * as Dialog from '#lib/components/ui/dialog/index.js';

	const terms = [
		'These terms govern your use of the service. By creating an account you agree to them and to the privacy policy.',
		'You are responsible for the content you upload and for keeping your password safe.',
		'We may change the service and these terms. When a change affects you, we email you 30 days before it takes effect.',
		'You can close your account at any time. We keep your data for 30 days so you can export it, then delete it.',
		'The service is provided as is. To the extent the law allows, we are not liable for indirect damages.',
		'Questions about these terms? Write to us; we reply within two working days.'
	];
</script>

<Dialog.Root>
	<Dialog.Trigger data-variant="outline">Terms of service</Dialog.Trigger>
	<Dialog.Backdrop />
	<Dialog.Content initialFocus="content" class="max-h-[min(32rem,85svh)]">
		<Dialog.Header>
			<Dialog.Title>Terms of service</Dialog.Title>
			<Dialog.Description>Please read before you continue.</Dialog.Description>
		</Dialog.Header>
		<div class="-mx-1 flex min-h-0 flex-col gap-3 overflow-y-auto px-1 text-sm leading-relaxed">
			{#each terms as paragraph (paragraph)}
				<p>{paragraph}</p>
			{/each}
		</div>
		<Dialog.Footer>
			<Dialog.Close data-variant="outline">Decline</Dialog.Close>
			<Dialog.Close value="accept">Accept</Dialog.Close>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
