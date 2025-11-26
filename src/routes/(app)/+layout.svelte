<script lang="ts">
	import * as Sidebar from '@/components/ui/sidebar';
	import { Separator } from '@/components/ui/separator';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { LayoutDashboard, Users, Shield, ArrowLeft } from '@lucide/svelte';

	let { children } = $props();

	// DEBUG: Track layout lifecycle and page changes
	$effect(() => {
		console.log('[app/+layout] $effect: page.url.pathname =', page.url.pathname);
	});

	$effect(() => {
		console.log('[app/+layout] $effect: children snippet reference =', children);
	});

	$effect(() => {
		return () => {
			console.log('[app/+layout] UNMOUNTING');
		};
	});

	console.log('[app/+layout] SCRIPT INIT');

	const navItems = [
		{ href: resolve('/'), label: 'Dashboard', icon: LayoutDashboard },
		{ href: resolve('/profile'), label: 'Profile', icon: Users }
	];

	function isActive(href: string): boolean {
		if (href === resolve('/')) {
			return page.url.pathname === href;
		}
		return page.url.pathname === href || page.url.pathname.startsWith(href + '/');
	}
</script>

<Sidebar.Provider>
	<Sidebar.Root>
		<Sidebar.Header class="p-4">
			<a href={resolve('/')} class="flex items-center gap-2">
				<span class="text-lg font-semibold">Example</span>
			</a>
		</Sidebar.Header>

		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>Student Section</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						{#each navItems as item (item.href)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton isActive={isActive(item.href)} tooltipContent={item.label}>
									{#snippet child({ props })}
										<!-- eslint-disable-next-line svelte/no-navigation-without-resolve - item.href uses resolve() -->
										<a href={item.href} {...props}>
											<item.icon class="h-4 w-4" />
											<span>{item.label}</span>
										</a>
									{/snippet}
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
						{/each}
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
			<div class="px-4">
				<Separator />
			</div>
			<Sidebar.Group>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						<Sidebar.MenuItem>
							<Sidebar.MenuButton tooltipContent="app Section">
								{#snippet child({ props })}
									<a href={resolve('/admin')} {...props}>
										<Shield class="h-4 w-4" />
										<span>Admin Section</span>
									</a>
								{/snippet}
							</Sidebar.MenuButton>
						</Sidebar.MenuItem>
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>

		<Sidebar.Rail />
	</Sidebar.Root>

	<Sidebar.Inset>
		<header class="flex h-14 shrink-0 items-center gap-2 border-b px-4 lg:h-[60px] lg:px-6">
			<Sidebar.Trigger class="-ml-1" />
			<Separator orientation="vertical" class="mr-2 h-4" />
			<div class="flex items-center gap-2">
				<span class="rounded-md bg-destructive/10 px-2 py-1 text-xs font-medium text-destructive">
					Students
				</span>
			</div>
		</header>
		<main class="flex-1 overflow-auto p-4">
			<!-- DEBUG: Removed {#key} to reproduce bug -->
			<!-- {#key page.url.pathname} -->
			{@render children()}
			<!-- {/key} -->
		</main>
	</Sidebar.Inset>
</Sidebar.Provider>
