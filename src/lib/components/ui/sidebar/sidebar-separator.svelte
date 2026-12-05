<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import { Separator } from '../separator/index.js';

	let props: ComponentProps<typeof Separator> = $props();
</script>

<Separator data-sidebar="separator" {...props} />
