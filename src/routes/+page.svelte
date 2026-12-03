<script lang="ts">
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
	import Pointer from '@lucide/svelte/icons/pointer';
	import * as Empty from '#lib/components/ui/empty/index.js';
	import { Button } from '#lib/components/ui/button/index.js';

	import ZeigerCard from '#lib/components/ZeigerCard.svelte';
	import CreateZeigerDialog from '#lib/components/CreateZeigerDialog.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="flex items-center justify-between p-4">
	<h1 class="text-2xl font-bold">Zeiger</h1>
	{#if data.zeiger.length > 0}
		<CreateZeigerDialog variant="outline" />
	{/if}
</div>

<div class="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
	{#each data.zeiger as shortcut (shortcut.id)}
		<ZeigerCard {shortcut} />
	{:else}
		<Empty.Root>
			<Empty.Header>
				<Empty.Media variant="icon">
					<Pointer />
				</Empty.Media>
				<Empty.Title>No Zeiger Yet</Empty.Title>
				<Empty.Description>
					You haven't created any Zeiger yet. Get started by creating your first Zeiger.
				</Empty.Description>
			</Empty.Header>
			<Empty.Content class="flex-row justify-center gap-2">
				<CreateZeigerDialog />
				<Button variant="outline">Import Zeiger</Button>
			</Empty.Content>
			<Button variant="link" href="##" class="text-muted-foreground" size="sm">
				Learn More <ArrowUpRightIcon />
			</Button>
		</Empty.Root>
	{/each}
</div>
