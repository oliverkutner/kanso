<script module lang="ts">
	export const meta = {
		title: 'Custom separator',
		description: 'Pass any icon as the Separator child.'
	};
</script>

<script lang="ts">
	import { resolve } from '$app/paths';
	import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
	import SlashIcon from '@lucide/svelte/icons/slash';
</script>

<Breadcrumb.Root>
	<Breadcrumb.List>
		<Breadcrumb.Item>
			<Breadcrumb.Link href={resolve('/')}>acme</Breadcrumb.Link>
		</Breadcrumb.Item>
		<Breadcrumb.Separator><SlashIcon aria-hidden="true" /></Breadcrumb.Separator>
		<Breadcrumb.Item>
			<Breadcrumb.Link href={resolve('/docs/components')}>web</Breadcrumb.Link>
		</Breadcrumb.Item>
		<Breadcrumb.Separator><SlashIcon aria-hidden="true" /></Breadcrumb.Separator>
		<Breadcrumb.Item>
			<Breadcrumb.Page>deployments</Breadcrumb.Page>
		</Breadcrumb.Item>
	</Breadcrumb.List>
</Breadcrumb.Root>
