<script lang="ts">
    import { authClient } from "$lib/auth/client";

    const signIn = () =>
    authClient.signIn.social({ provider: "github", callbackURL: "/todos" });
</script>