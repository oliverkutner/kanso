<script module lang="ts">
	export const meta = {
		title: 'Stacked group',
		description:
			'Overlap avatars with a negative space utility and a ring in the page background color.'
	};
</script>

<script lang="ts">
	import * as Avatar from '#lib/components/ui/avatar/index.js';

	const people = [
		{
			initials: 'CN',
			name: 'shadcn',
			src: 'https://pbs.twimg.com/profile_images/1593304942210478080/TUYae5z7_400x400.jpg'
		},
		{
			initials: 'PS',
			name: 'Pouya Saadeghi',
			src: 'https://pbs.twimg.com/profile_images/1579570915372896267/MGSjjpuY_400x400.jpg'
		},
		{
			initials: 'HJ',
			name: 'Hunter Johnston',
			src: 'https://avatars.githubusercontent.com/u/64506580?v=4'
		}
	];
</script>

<div class="flex -space-x-2">
	{#each people as person (person.initials)}
		<Avatar.Root class="ring-2 ring-background">
			<Avatar.Image src={person.src} alt={person.name} />
			<Avatar.Fallback>{person.initials}</Avatar.Fallback>
		</Avatar.Root>
	{/each}
	<Avatar.Root role="img" aria-label="4 more people" class="ring-2 ring-background">
		<Avatar.Fallback>+4</Avatar.Fallback>
	</Avatar.Root>
</div>
