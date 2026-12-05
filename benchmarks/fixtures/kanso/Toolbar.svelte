<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex items-center gap-2 p-4">
	<Badge data-variant="outline">v1.0</Badge>
	<Button data-size="sm" class="uppercase">Deploy</Button>
	<Button data-variant="outline" data-size="sm">Preview</Button>
	<Button data-variant="destructive" data-size="sm">Delete</Button>
</div>
