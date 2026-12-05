<script module lang="ts">
	export const meta = {
		title: 'Interactive Determinate Progress',
		description: 'Bind value from 0\u2013100 for live uploads or multi-step exports.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Progress from '#lib/components/ui/progress/index.js';

	let uploadProgress = $state(64);
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
	<Progress.Root value={uploadProgress}>
		<Progress.Label>Uploading quarterly-report.pdf</Progress.Label>
		<Progress.Value />
		<Progress.Track>
			<Progress.Indicator />
		</Progress.Track>
	</Progress.Root>
	<div class="flex items-center gap-2">
		<Button
			data-variant="outline"
			data-size="sm"
			onclick={() => (uploadProgress = Math.max(0, uploadProgress - 20))}
		>
			-20%
		</Button>
		<Button
			data-variant="outline"
			data-size="sm"
			onclick={() => (uploadProgress = Math.min(100, uploadProgress + 20))}
		>
			+20%
		</Button>
	</div>
</div>
