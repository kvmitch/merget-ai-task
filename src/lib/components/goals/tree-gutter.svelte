<script lang="ts">
	import type { Agent } from '$lib/types/merget';
	import { agentDotStyle } from '$lib/merget/agent-styles';

	const LANE = '1.25rem';

	type Props = {
		depth: number;
		ancestorIsLast: boolean[];
		agent: Agent;
		graphLanes: number;
	};

	let { depth, ancestorIsLast, agent, graphLanes }: Props = $props();
</script>

<!-- Git-style graph: fixed-width lane grid; only the dot moves by depth. Row text stays aligned after this block. -->
<div
	class="relative shrink-0 self-stretch overflow-visible"
	style:width="calc({graphLanes} * {LANE})"
	aria-hidden="true"
>
	{#each ancestorIsLast as last, i (i)}
		{#if !last}
			<!-- Slight vertical overlap between rows avoids 1px gaps from subpixel layout. -->
			<div
				class="pointer-events-none absolute -top-px z-0 h-[calc(100%+2px)] w-px -translate-x-1/2 bg-[#404040]"
				style:left="calc({i + 0.5} * {LANE})"
			></div>
		{/if}
	{/each}
	{#if depth > 0}
		<!-- Extend past lane bounds so the stub meets the vertical spine and the dot center. -->
		<div
			class="pointer-events-none absolute top-1/2 z-0 h-px -translate-y-1/2 bg-[#404040]"
			style:left="calc({depth - 0.5} * {LANE} - 1px)"
			style:width="calc({LANE} + 2px)"
		></div>
	{/if}
	<div
		class="absolute top-0 bottom-0 z-10 flex items-center justify-center"
		style:left="calc({depth} * {LANE})"
		style:width={LANE}
	>
		<div
			class="relative size-2 shrink-0 rounded-full ring-2 ring-background"
			style={agentDotStyle(agent)}
		></div>
	</div>
</div>
