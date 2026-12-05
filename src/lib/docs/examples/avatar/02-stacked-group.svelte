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
		{ initials: 'AL', name: 'Ada Lovelace' },
		{ initials: 'GH', name: 'Grace Hopper' },
		{ initials: 'KT', name: 'Ken Thompson' }
	];
</script>

<div class="flex -space-x-2">
	{#each people as person (person.initials)}
		<Avatar.Root role="img" aria-label={person.name} class="ring-2 ring-background">
			<Avatar.Fallback>{person.initials}</Avatar.Fallback>
		</Avatar.Root>
	{/each}
	<Avatar.Root role="img" aria-label="4 more people" class="ring-2 ring-background">
		<Avatar.Fallback>+4</Avatar.Fallback>
	</Avatar.Root>
</div>
