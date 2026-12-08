<script lang="ts">
	import "simpledotcss/simple.min.css";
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

<style>
    :global(body) {
        display: block;
        max-width: 45rem;
        margin: 0 auto;
        padding: 0 1rem;
    }
    :global(li form) {
        display: inline;
        margin: 0;
    }
    :global(li button) {
        margin: 0 0.15rem;
        padding: 0.2rem 0.6rem;
        font-size: 0.9rem;
    }
    :global(h1), :global(h2) {
        margin-block: 1rem 0.5rem;
    }
</style>
