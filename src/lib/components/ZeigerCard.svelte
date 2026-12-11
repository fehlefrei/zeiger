<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.ts';
	import type { SelectZeiger } from '#lib/server/db/schema.ts';

	let { shortcut }: { shortcut: SelectZeiger } = $props();
	const tags = $derived(Array.isArray(shortcut.tags) ? (shortcut.tags as string[]) : []);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{shortcut.title}</Card.Title>
		{#if shortcut.url}
			<Card.Description class="truncate">
				<a class="hover:underline" href={shortcut.url}>{shortcut.url}</a>
			</Card.Description>
		{/if}
	</Card.Header>
	{#if tags.length}
		<Card.Content class="flex flex-wrap gap-2 text-xs">
			{#each tags as tag (tag)}
				<span class="rounded-full border px-2 py-0.5">{tag}</span>
			{/each}
		</Card.Content>
	{/if}
	{#if shortcut.short}
		<Card.Footer>
			<a class="text-sm underline" href="/z/{shortcut.short}">/z/{shortcut.short}</a>
		</Card.Footer>
	{/if}
</Card.Root>
