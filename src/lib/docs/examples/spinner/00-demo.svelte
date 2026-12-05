<script lang="ts">
	import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex items-center gap-4">
	<Spinner data-size="sm" label="Small loading indicator" />
	<Spinner label="Default loading indicator" />
	<Spinner data-size="lg" label="Large loading indicator" />
</div>
