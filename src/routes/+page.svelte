<script lang="ts">
  import ZeigerCard from "#lib/components/ZeigerCard.svelte";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
</script>

<h1 class="p-4 text-2xl font-bold">Zeiger</h1>

<div class="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
  {#each data.shortcuts as shortcut (shortcut.id)}
    <ZeigerCard {shortcut} />
  {:else}
    <p>No shortcuts yet.</p>
  {/each}
</div>
