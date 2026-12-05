<script module lang="ts">
	export const meta = {
		title: 'As Link',
		description: 'Pass href and Button renders an <a> with the same look: no wrapper, no asChild.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
</script>

<Button href="/docs/installation">Get started</Button>
<Button
	href="https://github.com/oliverkutner/kanso"
	data-variant="outline"
	target="_blank"
	rel="noreferrer"
>
	GitHub
	<ArrowUpRightIcon aria-hidden="true" />
</Button>
