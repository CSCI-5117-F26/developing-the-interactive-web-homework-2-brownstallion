<script lang="ts">
    import { enhance } from "$app/forms";
    let { data, form } = $props();
</script>

<h1>Todos: {data.category}</h1>
<a href="/todos">All todos</a>
<a href="/done/{encodeURIComponent(data.category)}">Completed in this category</a>

<form method="POST" action="?/add" use:enhance>
    <input name="title" placeholder="New todo in {data.category}" required/>
    <button>Add</button>
</form>
{#if form?.error}<p>{form.error}</p>{/if}

<ul>
    <li>

    </li>
</ul>