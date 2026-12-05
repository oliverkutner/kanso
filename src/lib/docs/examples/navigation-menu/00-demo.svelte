<script lang="ts">
	import { resolve } from '$app/paths';
	import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
</script>

<NavigationMenu.Root aria-label="Preview navigation">
	<NavigationMenu.List>
		<NavigationMenu.Item value="guides">
			<NavigationMenu.Trigger>Guides</NavigationMenu.Trigger>
			<NavigationMenu.Content>
				<NavigationMenu.Link href={resolve('/docs')}>Introduction</NavigationMenu.Link>
				<NavigationMenu.Link href={resolve('/docs/theming')}>Theming</NavigationMenu.Link>
				<NavigationMenu.Link href={resolve('/docs/benchmarks')}>Benchmarks</NavigationMenu.Link>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
		<NavigationMenu.Item value="components">
			<NavigationMenu.Link href={resolve('/docs/components')}>Components</NavigationMenu.Link>
		</NavigationMenu.Item>
	</NavigationMenu.List>
	<NavigationMenu.Viewport />
</NavigationMenu.Root>
