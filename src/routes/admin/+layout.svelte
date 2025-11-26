<script lang="ts">
	import { resolve } from '$app/paths';
	const { children } = $props();
</script>

<main class="flex p-4 gap-4">
	<aside class="border-r-gray-300 border-0 px-4 border-r-2">
		<nav>
			<ul>
				<li><a href={resolve('/admin')}>Dashboard</a></li>
				<li><a href={resolve('/admin/users')}>Users</a></li>
				<li><a href={resolve('/admin/settings')}>Settings</a></li>
				<div class="my-2 border-t border-gray-300"></div>
				<li><a href={resolve('/')}>Back To Students</a></li>
			</ul>
		</nav>
	</aside>
	{@render children?.()}
</main>
