<script lang="ts">
	import * as Progress from '#lib/components/ui/progress/index.js';

	let progressValue = $state(66);
</script>

<div class="flex w-full max-w-sm flex-col gap-5">
	<Progress.Root value={progressValue}>
		<Progress.Label>Uploading invoice-q4.pdf</Progress.Label>
		<Progress.Value />
		<Progress.Track>
			<Progress.Indicator />
		</Progress.Track>
	</Progress.Root>
	<Progress.Root value={null}>
		<Progress.Label>Preparing export...</Progress.Label>
		<Progress.Track>
			<Progress.Indicator />
		</Progress.Track>
	</Progress.Root>
</div>
