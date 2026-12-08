<script lang="ts">
    import { enhance } from "$app/forms";
    let { data, form } = $props();
</script>

<h1>Todo</h1>
<p>Status: {data.todo.done ? "Done": "Not done"}</p>
<p>Created: { new Date(data.todo.createdAt).toLocaleString()}</p>

<form method="POST" action="?/save" use:enhance>

</form>
<form method="POST" action="?/toggle" use:enhance>

</form>
<form method="POST" action="?/delete">

</form>

