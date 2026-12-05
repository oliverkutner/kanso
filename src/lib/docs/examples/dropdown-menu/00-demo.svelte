<script lang="ts">
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
	<DropdownMenu.Content align="start">
		<DropdownMenu.Group>
			<DropdownMenu.GroupLabel>My Account</DropdownMenu.GroupLabel>
			<DropdownMenu.Item value="profile">
				Profile
				<DropdownMenu.Shortcut>⇧⌘P</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
			<DropdownMenu.Item value="billing">
				Billing
				<DropdownMenu.Shortcut>⌘B</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
			<DropdownMenu.Item value="settings">
				Settings
				<DropdownMenu.Shortcut>⌘S</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Group>
			<DropdownMenu.Item value="team">Team</DropdownMenu.Item>
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger>
					Invite users
					<ChevronRightIcon aria-hidden="true" />
				</DropdownMenu.SubTrigger>
				<DropdownMenu.SubContent>
					<DropdownMenu.Item value="email">Email</DropdownMenu.Item>
					<DropdownMenu.Item value="message">Message</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Item value="more">More...</DropdownMenu.Item>
				</DropdownMenu.SubContent>
			</DropdownMenu.Sub>
			<DropdownMenu.Item value="new-team">
				New Team
				<DropdownMenu.Shortcut>⌘+T</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Item value="github">GitHub</DropdownMenu.Item>
		<DropdownMenu.Item value="support">Support</DropdownMenu.Item>
		<DropdownMenu.Item value="api" disabled>API</DropdownMenu.Item>
		<DropdownMenu.Separator />
		<DropdownMenu.Item value="logout">
			Log out
			<DropdownMenu.Shortcut>⇧⌘Q</DropdownMenu.Shortcut>
		</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
