<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import * as Input from '../input/index.js';

	let { value = $bindable(), ...rest }: ComponentProps<typeof Input.Root> = $props();
</script>

<Input.Root data-sidebar="input" data-size="sm" {...rest} bind:value />
