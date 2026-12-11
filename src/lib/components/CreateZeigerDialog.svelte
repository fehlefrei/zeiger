<script lang="ts">
	import { refreshAll } from '$app/navigation';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import { Button, type ButtonProps } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import { Switch } from '#lib/components/ui/switch/index.js';
	import { createZeiger } from '../../routes/data.remote';

	let { variant = 'default' }: { variant?: ButtonProps['variant'] } = $props();

	let open = $state(false);
	let isPublic = $state(false);

	const fields = createZeiger.fields;
</script>

<Dialog.Root bind:open>
	<Dialog.Trigger>
		{#snippet child({ props })}
			<Button {...props} {variant}>Create Zeiger</Button>
		{/snippet}
	</Dialog.Trigger>
	<Dialog.Content class="sm:max-w-md">
		<form
			class="grid gap-4"
			{...createZeiger.enhance(async (form) => {
				if (await form.submit()) {
					form.element.reset();
					isPublic = false;
					open = false;
					await refreshAll();
				}
			})}
		>
			<Dialog.Header>
				<Dialog.Title>Create Zeiger</Dialog.Title>
				<Dialog.Description>Add a new shortcut.</Dialog.Description>
			</Dialog.Header>

			<div class="grid gap-2">
				<Label for="zeiger-title">Title</Label>
				<Input id="zeiger-title" required {...fields.title.as('text')} />
				{#each fields.title.issues() ?? [] as issue (issue.message)}
					<p class="text-sm text-destructive">{issue.message}</p>
				{/each}
			</div>

			<div class="grid gap-2">
				<Label for="zeiger-url">URL</Label>
				<Input id="zeiger-url" placeholder="https://example.com" {...fields.url.as('text')} />
				{#each fields.url.issues() ?? [] as issue (issue.message)}
					<p class="text-sm text-destructive">{issue.message}</p>
				{/each}
			</div>

			<div class="grid gap-2">
				<Label for="zeiger-short">Short</Label>
				<Input id="zeiger-short" placeholder="Generated if empty" {...fields.short.as('text')} />
			</div>

			<div class="flex items-center gap-2">
				<Switch
					id="zeiger-public"
					name={fields.public.as('checkbox').name}
					bind:checked={isPublic}
				/>
				<Label for="zeiger-public">Publicly Visible</Label>
			</div>

			<Dialog.Footer>
				<Dialog.Close>
					{#snippet child({ props })}
						<Button {...props} type="button" variant="outline">Cancel</Button>
					{/snippet}
				</Dialog.Close>
				<Button type="submit" disabled={createZeiger.pending > 0}>Create</Button>
			</Dialog.Footer>
		</form>
	</Dialog.Content>
</Dialog.Root>
