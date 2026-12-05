<script module lang="ts">
	export const meta = {
		title: 'With icon and as a link',
		description:
			'Icons size themselves; pass href-style markup through a plain anchor with data-slot="badge".'
	};
</script>

<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.js';
	import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
</script>

<div class="flex flex-wrap items-center gap-2.5">
	<Badge data-variant="success">
		<CircleCheckIcon aria-hidden="true" />
		Deployed
	</Badge>
	<Badge data-variant="outline">v2.4.0</Badge>
	<a href="https://github.com/sveltejs/svelte/releases" data-slot="badge" data-variant="secondary">
		Changelog
		<ArrowUpRightIcon aria-hidden="true" />
	</a>
</div>
