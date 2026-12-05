<script module lang="ts">
	export const meta = {
		title: 'Image with fallback',
		description:
			'Avatar.Image shows once it loads; Fallback shows while loading and when the image fails.'
	};
</script>

<script lang="ts">
	import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<div class="flex items-center gap-3">
	<Avatar.Root>
		<Avatar.Image src="https://github.com/sveltejs.png" alt="Svelte" />
		<Avatar.Fallback>SV</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.Root>
		<Avatar.Image src="https://avatars.invalid/broken.png" alt="Broken image" />
		<Avatar.Fallback>BI</Avatar.Fallback>
	</Avatar.Root>
</div>
