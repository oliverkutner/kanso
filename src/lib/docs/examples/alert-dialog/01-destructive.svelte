<script module lang="ts">
	export const meta = {
		title: 'Destructive',
		description:
			'For irreversible actions, make the confirming Close destructive and name the action in its label.'
	};
</script>

<script lang="ts">
	import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
</script>

<AlertDialog.Root>
	<AlertDialog.Trigger data-variant="destructive">Delete account</AlertDialog.Trigger>
	<AlertDialog.Backdrop />
	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title>Delete your account?</AlertDialog.Title>
			<AlertDialog.Description>
				This permanently deletes your account and its projects. This cannot be undone.
			</AlertDialog.Description>
		</AlertDialog.Header>
		<AlertDialog.Footer>
			<AlertDialog.Close data-variant="outline">Cancel</AlertDialog.Close>
			<AlertDialog.Close data-variant="destructive">Delete account</AlertDialog.Close>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
