<script lang="ts">
	import type { PageProps } from "./$types";

	let { data }: PageProps = $props();
</script>

<h1>Zeiger</h1>


{#each data.shortcuts as s}
	{s}
<p>name</p>
{/each}
