<script module lang="ts">
	export const meta = {
		title: 'Images Only, With a Size Limit',
		description: 'accept and maxSize reject files before they reach your code.'
	};
</script>

<script lang="ts">
	import * as FileInput from '#lib/components/ui/file-input/index.js';
	import ImageIcon from '@lucide/svelte/icons/image';
	import XIcon from '@lucide/svelte/icons/x';
</script>

<div class="w-full max-w-md">
	<FileInput.Root name="avatar" accept={['image/png', 'image/jpeg']} maxSize={2_000_000}>
		<FileInput.Dropzone>
			<ImageIcon class="size-5 text-muted-foreground" aria-hidden="true" />
			<p class="m-0">PNG or JPEG, up to 2 MB</p>
			<FileInput.Trigger>Upload avatar</FileInput.Trigger>
		</FileInput.Dropzone>
		<FileInput.List aria-label="Selected image">
			<FileInput.Item>
				{#snippet children({ file })}
					<span class="truncate">{file.name}</span>
					<span class="font-mono text-xs text-muted-foreground">
						{FileInput.formatFileSize(file.size)}
					</span>
					<FileInput.ItemRemove aria-label="Remove {file.name}">
						<XIcon aria-hidden="true" />
					</FileInput.ItemRemove>
				{/snippet}
			</FileInput.Item>
		</FileInput.List>
	</FileInput.Root>
</div>
