<script lang="ts">
	import './layout.css';
	import { ModeWatcher } from 'mode-watcher';
	import Header from '$lib/components/layout/header.svelte';
	import Footer from '$lib/components/layout/footer.svelte';

	/** Bump when replacing files under `static/` so browsers refetch (favicon 404s are cached aggressively). */
	const FAVICON_V = '1';

	let { children } = $props();
</script>

<svelte:head>
	<title>Merget AI</title>
	<meta name="description" content="Merget AI" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg?v={FAVICON_V}" />
	<link
		rel="icon"
		type="image/png"
		href="/favicon-96x96.png?v={FAVICON_V}"
		sizes="96x96"
	/>
	<link rel="icon" type="image/x-icon" href="/favicon.ico?v={FAVICON_V}" sizes="any" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v={FAVICON_V}" />
	<meta name="apple-mobile-web-app-title" content="Merget AI" />
	<link rel="manifest" href="/site.webmanifest?v={FAVICON_V}" />
</svelte:head>
<ModeWatcher />

<div class="flex min-h-svh flex-col">
	<Header />
	<main class="min-h-0 flex-1 overflow-auto">
		{@render children()}
	</main>
	<Footer />
</div>
