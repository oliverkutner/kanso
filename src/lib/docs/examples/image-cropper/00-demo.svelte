<script lang="ts">
	import * as ImageCropper from '#lib/components/ui/image-cropper/index.js';

	const sampleCropSvg =
		"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Crect width='640' height='360' fill='%23262626'/%3E%3Cpath d='M0 180h640M320 0v360M160 0v360M480 0v360' stroke='%23525252' stroke-width='1'/%3E%3Crect x='220' y='110' width='200' height='140' fill='none' stroke='%23e5e5e5' stroke-width='2'/%3E%3C/svg%3E";
</script>

<div class="w-full max-w-md">
	<ImageCropper.Root aria-label="Cover crop" src={sampleCropSvg} aspectRatio={16 / 9}>
		<ImageCropper.Viewport>
			<ImageCropper.Image alt="Sample grid" />
			<ImageCropper.Selection>
				<ImageCropper.Grid />
			</ImageCropper.Selection>
			<ImageCropper.Handle position="nw" />
			<ImageCropper.Handle position="ne" />
			<ImageCropper.Handle position="sw" />
			<ImageCropper.Handle position="se" />
		</ImageCropper.Viewport>
	</ImageCropper.Root>
</div>
