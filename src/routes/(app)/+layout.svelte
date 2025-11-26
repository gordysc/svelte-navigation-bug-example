<script lang="ts">
	const { children } = $props();
</script>

<main class="flex p-4 gap-4">
	<aside class="border-r-gray-300 border-0 px-4 border-r-2">
		<nav>
			<ul>
				<li><a href="/">Courses</a></li>
				<li><a href="/profile">Profile</a></li>
				<div class="my-2 border-t border-gray-300"></div>
				<li><a href="/admin">Admin Section</a></li>
			</ul>
		</nav>
	</aside>
	{@render children?.()}
</main>
