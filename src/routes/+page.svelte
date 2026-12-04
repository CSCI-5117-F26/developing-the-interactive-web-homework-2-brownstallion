<script lang="ts">
    import { authClient } from "$lib/auth/client";

    const signIn = () =>
    authClient.signIn.social({ provider: "github", callbackURL: "/todos" });
</script>

<main>
    <h1>Ayman's todo app</h1>
    <button onclick={signIn}>Sign in with GitHub</button>
</main>