<script lang="ts">
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
</script>

<Dialog.Root>
	<Dialog.Trigger data-variant="outline">Edit profile</Dialog.Trigger>
	<Dialog.Backdrop />
	<Dialog.Content>
		<Dialog.Close data-variant="ghost" data-size="icon-sm" aria-label="Close" />
		<Dialog.Header>
			<Dialog.Title>Edit profile</Dialog.Title>
			<Dialog.Description>
				Make changes to your public profile here. Click save when you're done.
			</Dialog.Description>
		</Dialog.Header>
		<div class="flex flex-col gap-3">
			<Field.Root name="profile-name">
				<Field.Label>Name</Field.Label>
				<Input.Root defaultValue="Ada Lovelace" />
			</Field.Root>
			<Field.Root name="profile-username">
				<Field.Label>Username</Field.Label>
				<Input.Root defaultValue="@ada" />
			</Field.Root>
		</div>
		<Dialog.Footer>
			<Dialog.Close data-variant="outline">Cancel</Dialog.Close>
			<Dialog.Close>Save changes</Dialog.Close>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
