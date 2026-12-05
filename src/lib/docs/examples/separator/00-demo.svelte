<script lang="ts">
	import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="w-full max-w-sm">
	<div class="pb-3">
		<p class="text-sm font-medium">Acme Design System</p>
		<p class="text-xs text-muted-foreground">Shared components and interface guidelines.</p>
	</div>
	<Separator />
	<div class="flex items-center gap-4 pt-3 text-sm">
		<span>Blog</span>
		<Separator orientation="vertical" />
		<span>Docs</span>
		<Separator orientation="vertical" />
		<span>Source</span>
	</div>
</div>
