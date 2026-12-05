<script lang="ts">
	import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
</script>

<AlertDialog.Root>
	<AlertDialog.Trigger data-variant="destructive">Delete account</AlertDialog.Trigger>
	<AlertDialog.Backdrop />
	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
			<AlertDialog.Description>
				This action cannot be undone. This will permanently delete your account and remove your data
				from our servers.
			</AlertDialog.Description>
		</AlertDialog.Header>
		<AlertDialog.Footer>
			<AlertDialog.Close data-variant="outline">Cancel</AlertDialog.Close>
			<AlertDialog.Close
				value="confirm"
				data-variant="destructive"
				data-agent-confirm="Permanently deletes the user account"
			>
				Delete account
			</AlertDialog.Close>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
