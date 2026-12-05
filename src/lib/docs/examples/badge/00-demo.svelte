<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap items-center gap-2.5">
	<Badge>Active</Badge>
	<Badge data-variant="secondary">Draft</Badge>
	<Badge data-variant="outline">Pending</Badge>
	<Badge data-variant="success">Verified</Badge>
	<Badge data-variant="warning">Degraded</Badge>
	<Badge data-variant="destructive">Failed</Badge>
</div>
