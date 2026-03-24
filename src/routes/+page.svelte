<script lang="ts">
	import raw from '$lib/data/data.json';
	import GoalsTree from '$lib/components/goals/goals-tree.svelte';
	import type { MergetItem } from '$lib/types/merget';
	import { buildGoalTree, countPromptsPerGoal, partitionData } from '$lib/merget/build-trees';

	const items = raw as MergetItem[];
	const { goals, prompts } = partitionData(items);
	const roots = buildGoalTree(goals);
	const promptCounts = Object.fromEntries(countPromptsPerGoal(prompts));
</script>

<div class="w-full px-6 py-6">
	<GoalsTree {roots} {prompts} {promptCounts} />
</div>
