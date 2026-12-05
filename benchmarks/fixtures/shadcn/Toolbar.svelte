<script lang="ts">
	import Button from './Button.svelte';
	import Badge from './Badge.svelte';
</script>

<div class="flex items-center gap-2 p-4">
	<Badge variant="outline">v1.0</Badge>
	<Button variant="default" size="sm" class="uppercase">Deploy</Button>
	<Button variant="outline" size="sm">Preview</Button>
	<Button variant="destructive" size="sm">Delete</Button>
</div>
