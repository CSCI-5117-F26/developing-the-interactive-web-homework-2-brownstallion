<script lang="ts">
	import favicon from "#lib/assets/favicon.svg";
	import { authClient } from "#lib/auth/client";
	import { goto } from "$app/navigation";
	import type { LayoutProps } from "./$types";

	let { data, children }: LayoutProps = $props();

	async function logout() {
		await authClient.signOut();
		await goto("/", {invalidateAll: true });
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if data.user}
<header>
	<span>{data.user.email}</span>
		<button onclick={logout}>Log out</button>
</header>
{/if}

{@render children()}
