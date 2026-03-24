<script lang="ts">
	import type { PromptNode } from '$lib/types/merget';
	import { formatRelativeTime } from '$lib/merget/format-relative';
	import { agentDotStyle } from '$lib/merget/agent-styles';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import Clock from '@lucide/svelte/icons/clock';
	import TreeGutter from './tree-gutter.svelte';
	import PromptTreeRow from './prompt-tree-row.svelte';

	type Props = {
		prompt: PromptNode;
		depth: number;
		ancestorIsLast: boolean[];
		isLast: boolean;
		graphLanes: number;
	};

	let { prompt, depth, ancestorIsLast, isLast, graphLanes }: Props = $props();
</script>

<div class="group/row">
	{#each prompt.children as child, j (child.id)}
		<PromptTreeRow
			prompt={child}
			depth={depth + 1}
			ancestorIsLast={[...ancestorIsLast, isLast]}
			/* bottom-to-top: first sibling has "no siblings above" */
			isLast={j === 0}
			{graphLanes}
		/>
	{/each}

	<div
		class="flex min-h-11 w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors duration-150 hover:bg-muted/50"
	>
		<TreeGutter {depth} {ancestorIsLast} agent={prompt.agent} {graphLanes} />
		<div
			class="w-0.5 self-stretch rounded-full opacity-90"
			style={agentDotStyle(prompt.agent)}
			aria-hidden="true"
		></div>
		<span class="min-w-0 flex-1 truncate text-sm text-foreground">{prompt.title}</span>
		<span class="flex shrink-0 items-center gap-3 text-xs text-muted-foreground tabular-nums">
			<span class="font-mono">&gt;_ prompt</span>
			<span class="flex items-center gap-1">
				<Clock class="size-3.5 shrink-0 opacity-70" />
				<span>{formatRelativeTime(prompt.created_at)}</span>
			</span>
			<ChevronRight class="size-4 shrink-0 text-muted-foreground/60" />
		</span>
	</div>
</div>
