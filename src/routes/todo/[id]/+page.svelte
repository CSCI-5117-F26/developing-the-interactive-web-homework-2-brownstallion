<script lang="ts">
    import { enhance } from "$app/forms";
    let { data, form } = $props();
</script>

<h1>Todo</h1>
<p>Status: {data.todo.done ? "Done": "Not done"}</p>
<p>Created: { new Date(data.todo.createdAt).toLocaleString()}</p>
<p>Category: {data.todo.category ?? "None"}</p>

<form method="POST" action="?/save" use:enhance>
    <input name="title" value={data.todo.title} required />
    <button>Save</button>
</form>
{#if form?.error}<p>{form.error}</p>{/if}

<form method="POST" action="?/setCategory" use:enhance>

</form>
{#if form?.categoryError}<p>{form.categoryError}</p>{/if}

<form method="POST" action="?/toggle" use:enhance>
    <button>{data.todo.done ? "Mark not done" : "Mark done"}</button>
</form>
<form method="POST" action="?/delete">
    <button>Delete</button>
</form>

<a href="/todos">Back to todos</a>
