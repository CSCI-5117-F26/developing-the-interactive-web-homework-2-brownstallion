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
    {#each data.todos as todo (todo.id)}
    <li>
        <a href="/todo/{todo.id}">{todo.title}</a>
        <form method="POST" action="?/complete" use:enhance style="display:inline">
            <input type="hidden" name="id" value={todo.id}/>
            <button>Done</button>
        </form>
        <form method="POST" action="?/delete" use:enhance style="display:inline">
            <input type="hidden" name="id" value={todo.id}/>
            <button>Delete</button>
        </form>
    </li>
    {:else}
        <li>Nothing to do in this category</li>
    {/each}
</ul>