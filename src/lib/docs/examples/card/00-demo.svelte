<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
</script>

<Card.Root class="w-full max-w-sm">
	<Card.Header>
		<Card.Title>Sign in to your account</Card.Title>
		<Card.Description>Enter your email below to access your workspace.</Card.Description>
		<Card.Action>
			<Button data-variant="link" data-size="sm" class="px-0">Sign up</Button>
		</Card.Action>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		<Field.Root name="login-email">
			<Field.Label>Email</Field.Label>
			<Input.Root type="email" placeholder="alex@acme.com" />
		</Field.Root>
		<Field.Root name="login-password">
			<div class="flex items-center justify-between">
				<Field.Label>Password</Field.Label>
				<span class="text-xs text-muted-foreground underline underline-offset-4">
					Forgot password?
				</span>
			</div>
			<Input.Root type="password" placeholder="••••••••" />
		</Field.Root>
	</Card.Content>
	<Card.Footer class="flex-col gap-2">
		<Button class="w-full">Sign in</Button>
		<Button data-variant="outline" class="w-full">Continue with GitHub</Button>
	</Card.Footer>
</Card.Root>
