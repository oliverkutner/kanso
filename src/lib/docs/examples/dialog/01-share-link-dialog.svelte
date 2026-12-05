<script module lang="ts">
	export const meta = {
		title: 'Share Link Dialog',
		description: 'Combine Dialog with ButtonGroup for copyable invite URLs.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import ShareIcon from '@lucide/svelte/icons/share';
</script>

<Dialog.Root>
	<Dialog.Trigger data-variant="outline">
		<ShareIcon aria-hidden="true" />
		Share link
	</Dialog.Trigger>
	<Dialog.Backdrop />
	<Dialog.Content>
		<div class="flex flex-col gap-1.5">
			<Dialog.Title>Share document</Dialog.Title>
			<Dialog.Description>Anyone with this link can view this document.</Dialog.Description>
		</div>
		<ButtonGroup.Root aria-label="Copy share link" class="w-full">
			<Input.Root
				defaultValue="https://app.example.com/docs/q4-plan"
				readonly
				aria-label="Share URL"
			/>
			<Button data-variant="outline" data-size="icon" aria-label="Copy URL">
				<CopyIcon aria-hidden="true" />
			</Button>
		</ButtonGroup.Root>
		<div class="flex justify-end">
			<Dialog.Close data-variant="outline">Close</Dialog.Close>
		</div>
	</Dialog.Content>
</Dialog.Root>
