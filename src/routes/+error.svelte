<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head><title>{page.status} — Chairul Rozikin</title><meta name="robots" content="noindex" /></svelte:head>

<main class="error-page container"><a class="wordmark" href="/">chairul rozikin<span class="accent">.</span></a><p class="eyebrow">{page.status}</p><h1>{page.status === 404 ? 'Nothing here just yet.' : 'Something went wrong.'}</h1><p>{page.status === 404 ? 'The page you’re looking for may have moved.' : 'Please try again in a moment.'}</p><a class="button button-primary" href="/">Back to the profile</a></main>
