<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '../app.css';
	// TODO: import app.css here so global styles apply to all pages
	// TODO: add a site header with the Lighthouse wordmark linking to home
	// TODO: constrain page content to a readable max-width and center it
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<main>
	{@render children()}
</main>

<style>
	main {
		max-width: 1100px;
		margin: 0 auto;
		padding: 16px 12px;
	}
</style>
