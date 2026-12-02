<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import './site.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#0b121b" />
</svelte:head>

{@render children()}
