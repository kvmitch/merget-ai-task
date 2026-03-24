<script lang="ts">
	import * as ButtonGroup from '$lib/components/ui/button-group/index.js';
	import { Button } from '$lib/components/ui/button/index.js';

	import { AGENT_COLORS, AGENT_LABELS, AGENT_LEGEND_ORDER } from '$lib/merget/agent-styles';
</script>

<footer class="flex items-center justify-between p-4">
	<!-- Agent Legend -->
	<div class="flex items-center justify-start gap-4">
		{#each AGENT_LEGEND_ORDER as id (id)}
			<div class="flex items-center justify-start gap-2">
				<div class="size-2 rounded-full" style="background-color: {AGENT_COLORS[id]}"></div>
				<span>
					{AGENT_LABELS[id]}
				</span>
			</div>
		{/each}
	</div>

	<!-- Merge and Squash Buttons -->
	<ButtonGroup.Root aria-label="Button group for merge and squash">
		<Button variant="outline" size="sm">Merge</Button>
		<Button variant="outline" size="sm">Squash</Button>
	</ButtonGroup.Root>
</footer>
