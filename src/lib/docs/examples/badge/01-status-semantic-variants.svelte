<script module lang="ts">
	export const meta = {
		title: 'Status & Semantic Variants',
		description: 'All seven data-variant values for labels, statuses, and counts.'
	};
</script>

<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<Badge>Active</Badge>
<Badge data-variant="secondary">Draft</Badge>
<Badge data-variant="outline">Pending</Badge>
<Badge data-variant="ghost">Archived</Badge>
<Badge data-variant="success">Healthy</Badge>
<Badge data-variant="warning">Degraded</Badge>
<Badge data-variant="destructive">Failed</Badge>
