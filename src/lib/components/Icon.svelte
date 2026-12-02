<script lang="ts">
	let { name, size = 24 }: {
		name: 'pipeline' | 'cloud' | 'people' | 'mail' | 'linkedin' | 'location' | 'graduation' | 'spark';
		size?: number;
	} = $props();
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
	{#if name === 'pipeline'}
		<rect x="2.5" y="3" width="6" height="6" rx="1.5" />
		<rect x="15.5" y="15" width="6" height="6" rx="1.5" />
		<path d="M8.5 6h6a4 4 0 0 1 4 4v5M5.5 9v9h10M12 3v6m-3 3h6" />
	{:else if name === 'cloud'}
		<path d="M7 17H5.5a4 4 0 0 1-.6-7.95 7 7 0 0 1 13.65-1.1A4.6 4.6 0 0 1 19 17h-2" />
		<path d="M9 15h6v6H9zM12 12v3m-6 3h3m6 0h3" />
	{:else if name === 'people'}
		<circle cx="9" cy="8" r="3" /><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v3" />
	{:else if name === 'mail'}
		<rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" />
	{:else if name === 'linkedin'}
		<rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7.5 10v7m0-10v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
	{:else if name === 'location'}
		<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" />
	{:else if name === 'graduation'}
		<path d="m2 6 10-4 10 4-10 4L2 6Zm4 2v3c3 2 9 2 12 0V8m4-2v5M8 14l-4 3 2 4 2-1v2h8v-2l2 1 2-4-4-3-4 3-4-3Zm4 3v5" />
	{:else}
		<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z" />
	{/if}
</svg>
