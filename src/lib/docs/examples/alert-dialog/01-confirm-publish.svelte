<script module lang="ts">
	export const meta = {
		title: 'Confirm a Non-Destructive Action',
		description:
			'Not every confirmation is a delete: the default variant for actions that are hard to undo but safe.'
	};
</script>

<script lang="ts">
	import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
</script>

<AlertDialog.Root>
	<AlertDialog.Trigger data-variant="outline">Publish release</AlertDialog.Trigger>
	<AlertDialog.Backdrop />
	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title>Publish v2.4.0 to production?</AlertDialog.Title>
			<AlertDialog.Description>
				12,400 active users will get this version on their next page load.
			</AlertDialog.Description>
		</AlertDialog.Header>
		<AlertDialog.Footer>
			<AlertDialog.Close data-variant="outline">Not yet</AlertDialog.Close>
			<AlertDialog.Close value="confirm">Publish</AlertDialog.Close>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
