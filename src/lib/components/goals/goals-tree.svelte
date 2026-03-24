<script lang="ts">
	import { SvelteSet } from 'svelte/reactivity';

	import type { GoalNode, Prompt } from '$lib/types/merget';
	import { maxGoalTreeDepth } from '$lib/merget/build-trees';

	import GoalTreeRow from './goal-tree-row.svelte';

	type Props = {
		roots: GoalNode[];
		prompts: Prompt[];
		promptCounts: Record<string, number>;
	};

	let { roots, prompts, promptCounts }: Props = $props();

	let expanded = new SvelteSet<string>();

	const goalGraphLanes = $derived(maxGoalTreeDepth(roots) + 1);
	const orderedRoots = $derived([...roots].reverse());

	function toggle(id: string) {
		if (expanded.has(id)) expanded.delete(id);
		else expanded.add(id);
	}
</script>

<div class="flex w-full flex-col">
	{#each orderedRoots as g, i (g.id)}
		<GoalTreeRow
			goal={g}
			depth={0}
			ancestorIsLast={[]}
			/* In bottom-to-top layout, "no siblings above" == first item. */
			isLast={i === 0}
			graphLanes={goalGraphLanes}
			{prompts}
			{promptCounts}
			{expanded}
			{toggle}
		/>
	{/each}
</div>
