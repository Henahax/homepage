<script lang="ts">
	import type { Snippet } from 'svelte'

	let {
		icon,
		name,
		usercount,
		content
	}: {
		icon?: Snippet
		name?: Snippet
		usercount?: Snippet
		content?: Snippet
	} = $props()
</script>

<details open>
	<summary class="flex">
		<div class="grid w-full grid-cols-[auto_auto_1fr_auto] items-center gap-2">
			<i class="arrow fa-solid fa-angle-right text-xs"></i>
			{@render icon?.()}
			{@render name?.()}
			{@render usercount?.()}
		</div>
	</summary>
	{@render content?.()}
</details>
