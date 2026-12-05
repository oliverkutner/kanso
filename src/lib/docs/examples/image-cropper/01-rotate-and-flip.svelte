<script module lang="ts">
	export const meta = {
		title: 'Zoom, Rotate and Flip',
		description:
			'Zoom is a range input under the photo. The crop turns with the image, so it keeps the same part of the photo; R rotates from the keyboard.'
	};
</script>

<script lang="ts">
	import * as ImageCropper from '#lib/components/ui/image-cropper/index.js';
	import FlipHorizontalIcon from '@lucide/svelte/icons/flip-horizontal';
	import RotateCwIcon from '@lucide/svelte/icons/rotate-cw';

	const photo =
		"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%23e5e5e5'/%3E%3Ccircle cx='180' cy='150' r='70' fill='%23a3a3a3'/%3E%3Cpath d='M0 400 220 220l140 110 90-70 150 140Z' fill='%23525252'/%3E%3C/svg%3E";
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
	<ImageCropper.Root aria-label="Photo crop" src={photo} aspectRatio={1}>
		<ImageCropper.Viewport>
			<ImageCropper.Image alt="Landscape" />
			<ImageCropper.Selection>
				<ImageCropper.Grid />
			</ImageCropper.Selection>
			<ImageCropper.Handle position="nw" />
			<ImageCropper.Handle position="ne" />
			<ImageCropper.Handle position="sw" />
			<ImageCropper.Handle position="se" />
		</ImageCropper.Viewport>
		<ImageCropper.Zoom aria-label="Zoom" />
		<div class="flex gap-2">
			<ImageCropper.Rotate data-variant="outline" data-size="sm">
				<RotateCwIcon aria-hidden="true" />
				Rotate
			</ImageCropper.Rotate>
			<ImageCropper.Flip data-variant="outline" data-size="sm">
				<FlipHorizontalIcon aria-hidden="true" />
				Flip
			</ImageCropper.Flip>
		</div>
	</ImageCropper.Root>
</div>
