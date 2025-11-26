<script lang="ts">
	import { getPosts } from './page.remote';
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<ul>
	{#await getPosts() then posts}
		{#each posts as post}
			<li>{post.title}</li>
		{/each}
	{:catch error}
		<li>Error loading posts: {error.message}</li>
	{/await}
</ul>
