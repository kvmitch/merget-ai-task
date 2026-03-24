<script lang="ts">
	import { toggleMode } from 'mode-watcher';

	import SunIcon from '@lucide/svelte/icons/sun';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import GitCompare from '@lucide/svelte/icons/git-compare';
	import Funnel from '@lucide/svelte/icons/funnel';

	import { Button } from '$lib/components/ui/button/index.js';
	import * as Tabs from '$lib/components/ui/tabs/index.js';

	let viewType = $state('tree-view');
</script>

<header class="flex items-center justify-between p-4">
	<!-- Logo -->
	<div class="flex items-center justify-start gap-2">
		<GitCompare />
		Goals
	</div>
	<!-- Actions -->
	<div class="flex items-center gap-2">
		<Button onclick={toggleMode} variant="outline" size="icon">
			<SunIcon
				class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all! dark:scale-0 dark:-rotate-90"
			/>
			<MoonIcon
				class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all! dark:scale-100 dark:rotate-0"
			/>
			<span class="sr-only">Toggle theme</span>
		</Button>
		<Button variant="outline" size="icon">
			<Funnel />
			<span class="sr-only">Filter goals</span>
		</Button>
		<Tabs.Root bind:value={viewType}>
			<Tabs.List>
				<Tabs.Trigger value="map-view">Map</Tabs.Trigger>
				<Tabs.Trigger value="tree-view">Tree</Tabs.Trigger>
			</Tabs.List>
		</Tabs.Root>
	</div>
</header>
