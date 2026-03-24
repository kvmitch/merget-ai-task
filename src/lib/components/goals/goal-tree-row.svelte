<script lang="ts">
	import type { GoalNode, Prompt } from '$lib/types/merget';
	import { buildPromptTreeForGoal, maxPromptTreeDepth } from '$lib/merget/build-trees';
	import { formatRelativeTime } from '$lib/merget/format-relative';
	import { agentDotStyle } from '$lib/merget/agent-styles';
	import { fade, slide } from 'svelte/transition';
	import { quartOut, quintIn } from 'svelte/easing';

	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import Clock from '@lucide/svelte/icons/clock';
	import Terminal from '@lucide/svelte/icons/terminal';

	import TreeGutter from './tree-gutter.svelte';
	import PromptTreeRow from './prompt-tree-row.svelte';
	import GoalTreeRow from './goal-tree-row.svelte';

	type Props = {
		goal: GoalNode;
		depth: number;
		ancestorIsLast: boolean[];
		isLast: boolean;
		graphLanes: number;
		prompts: Prompt[];
		promptCounts: Record<string, number>;
		expanded: Set<string>;
		toggle: (id: string) => void;
	};

	let {
		goal,
		depth,
		ancestorIsLast,
		isLast,
		graphLanes,
		prompts,
		promptCounts,
		expanded,
		toggle
	}: Props = $props();

	const isOpen = $derived(expanded.has(goal.id));
	const promptRoots = $derived(buildPromptTreeForGoal(prompts, goal.id));
	const promptGraphLanes = $derived(maxPromptTreeDepth(promptRoots) + 1);
	const count = $derived(promptCounts[goal.id] ?? 0);

	const promptSlideIn = { duration: 300, easing: quartOut, axis: 'y' as const };
	const promptSlideOut = { duration: 240, easing: quintIn, axis: 'y' as const };
	const promptFadeIn = { duration: 220, easing: quartOut };
	const promptFadeOut = { duration: 180, easing: quintIn };
</script>

<div class="group/row">
	{#each goal.children as child, j (child.id)}
		<GoalTreeRow
			goal={child}
			depth={depth + 1}
			ancestorIsLast={[...ancestorIsLast, isLast]}
			/* bottom-to-top: first sibling has "no siblings above" */
			isLast={j === 0}
			{graphLanes}
			{prompts}
			{promptCounts}
			{expanded}
			{toggle}
		/>
	{/each}

	{#if isOpen && promptRoots.length > 0}
		<div
			class="ml-3 overflow-hidden border-l border-border pl-3 sm:ml-4 sm:pl-4"
			in:slide={promptSlideIn}
			out:slide={promptSlideOut}
		>
			<div in:fade={promptFadeIn} out:fade={promptFadeOut}>
				{#each promptRoots as p, i (p.id)}
					<PromptTreeRow
						prompt={p}
						depth={0}
						ancestorIsLast={[]}
						/* bottom-to-top: first item has no siblings above */
						isLast={i === 0}
						graphLanes={promptGraphLanes}
					/>
				{/each}
			</div>
		</div>
	{/if}

	<button
		type="button"
		class="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-md px-2 text-left transition-colors duration-150 hover:bg-muted/50"
		onclick={() => toggle(goal.id)}
		aria-expanded={isOpen}
	>
		<TreeGutter {depth} {ancestorIsLast} agent={goal.agent} {graphLanes} />
		<div class="h-5 w-0.5" style={agentDotStyle(goal.agent)} aria-hidden="true"></div>
		<!-- Title -->
		<span class="min-w-0 flex-1 truncate py-1.5 text-sm font-medium text-foreground"
			>{goal.title}</span
		>
		<!-- Info and chevron -->
		<div class="flex shrink-0 items-center gap-3 text-xs text-muted-foreground tabular-nums">
			<!-- Prompt count -->
			<div class="flex items-center gap-1 font-mono">
				<Terminal class="size-3.5 shrink-0 opacity-70" />
				<span>
					{count} prompt{count === 1 ? '' : 's'}
				</span>
			</div>
			<!-- Updated at -->
			<div class="flex items-center gap-1">
				<Clock class="size-3.5 shrink-0 opacity-70" />
				<span>{formatRelativeTime(goal.updated_at)}</span>
			</div>
			<!-- Chevron -->
			<ChevronRight
				class="size-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover/row:translate-x-0.5 motion-reduce:transition-none {isOpen
					? '-rotate-90'
					: ''}"
			/>
		</div>
	</button>
</div>
