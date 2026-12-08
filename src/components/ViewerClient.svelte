<script lang="ts">
	import type { Snippet } from 'svelte'

	let {
		icon,
		name,
		add
	}: {
		icon?: Snippet
		name?: Snippet
		add?: Snippet
	} = $props()
</script>

<li class="client grid grid-cols-[auto_1fr_auto] items-center gap-2">
	{@render icon?.()}
	{@render name?.()}
	{@render add?.()}
</li>
