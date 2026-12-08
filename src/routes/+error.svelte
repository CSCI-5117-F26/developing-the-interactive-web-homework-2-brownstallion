<script lang="ts">
    import { page } from "$app/state";
</script>
<h1>{page.status}</h1>
<p>{page.status === 404 ? "Page not found." : page.error?.message}</p>
<a href="/">Home</a>