<script lang="ts">
	import { getCourses } from './page.remote';
</script>

<ul>
	{#await getCourses() then courses}
		{#each courses as course}
			<li>{course.title}</li>
		{/each}
	{:catch error}
		<li>Error loading courses: {error.message}</li>
	{/await}
</ul>
