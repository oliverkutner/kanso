<script lang="ts">
	import * as FileInput from '#lib/components/ui/file-input/index.js';
	import XIcon from '@lucide/svelte/icons/x';
</script>

<div class="w-full max-w-md">
	<FileInput.Root name="preview-files" multiple>
		<FileInput.Dropzone>
			<p class="m-0">Drop files here or browse from disk</p>
			<FileInput.Trigger>Choose files</FileInput.Trigger>
		</FileInput.Dropzone>
		<FileInput.List aria-label="Selected files">
			<FileInput.Item>
				{#snippet children({ file })}
					<span class="truncate">{file.name}</span>
					<span class="font-mono text-xs text-muted-foreground">
						{FileInput.formatFileSize(file.size)}
					</span>
					<FileInput.ItemRemove aria-label="Remove {file.name}">
						<XIcon class="h-3.5 w-3.5" aria-hidden="true" />
					</FileInput.ItemRemove>
				{/snippet}
			</FileInput.Item>
		</FileInput.List>
	</FileInput.Root>
</div>
