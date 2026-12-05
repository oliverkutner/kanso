<script lang="ts">
	import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<div class="flex items-center gap-3">
	<Avatar.Root data-size="sm">
		<Avatar.Image
			src="https://pbs.twimg.com/profile_images/1593304942210478080/TUYae5z7_400x400.jpg"
			alt="shadcn"
		/>
		<Avatar.Fallback>CN</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.Root>
		<Avatar.Image
			src="https://pbs.twimg.com/profile_images/1579570915372896267/MGSjjpuY_400x400.jpg"
			alt="Pouya Saadeghi"
		/>
		<Avatar.Fallback>PS</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.Root data-size="lg">
		<Avatar.Image
			src="https://avatars.githubusercontent.com/u/64506580?v=4"
			alt="Hunter Johnston"
		/>
		<Avatar.Fallback>HJ</Avatar.Fallback>
	</Avatar.Root>
</div>
