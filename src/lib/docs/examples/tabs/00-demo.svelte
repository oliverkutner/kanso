<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root defaultValue="account" class="w-full max-w-sm">
	<Tabs.List aria-label="Account settings">
		<Tabs.Tab value="account">Account</Tabs.Tab>
		<Tabs.Tab value="password">Password</Tabs.Tab>
		<Tabs.Indicator />
	</Tabs.List>
	<Tabs.Panel value="account">
		<Card.Root data-size="sm">
			<Card.Header>
				<Card.Title>Account</Card.Title>
				<Card.Description>Make changes to your account details here.</Card.Description>
			</Card.Header>
			<Card.Content class="flex flex-col gap-3">
				<Field.Root name="tab-name">
					<Field.Label>Name</Field.Label>
					<Input.Root defaultValue="Ada Lovelace" />
				</Field.Root>
				<Field.Root name="tab-user">
					<Field.Label>Username</Field.Label>
					<Input.Root defaultValue="@ada" />
				</Field.Root>
			</Card.Content>
			<Card.Footer>
				<Button data-size="sm">Save changes</Button>
			</Card.Footer>
		</Card.Root>
	</Tabs.Panel>
	<Tabs.Panel value="password">
		<Card.Root data-size="sm">
			<Card.Header>
				<Card.Title>Password</Card.Title>
				<Card.Description>
					Change your password. After saving you will be signed out.
				</Card.Description>
			</Card.Header>
			<Card.Content class="flex flex-col gap-3">
				<Field.Root name="tab-current">
					<Field.Label>Current password</Field.Label>
					<Input.Root type="password" />
				</Field.Root>
				<Field.Root name="tab-new">
					<Field.Label>New password</Field.Label>
					<Input.Root type="password" />
				</Field.Root>
			</Card.Content>
			<Card.Footer>
				<Button data-size="sm">Save password</Button>
			</Card.Footer>
		</Card.Root>
	</Tabs.Panel>
</Tabs.Root>
