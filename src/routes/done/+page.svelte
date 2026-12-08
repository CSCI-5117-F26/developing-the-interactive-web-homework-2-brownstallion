<script lang="ts">
	import { categories } from "#lib/todos.js";
    import { enhance } from "$app/forms";
    let { data, form } = $props();
</script>

<h1>Done</h1>
<a href="/todos">Back to todos</a>

<h2>Categories</h2>
<ul>
    {#each data.categories as cat (cat.id)}
    <li>
        <a href="/done/{encodeURIComponent(cat.name)}">{cat.name}</a>
    </li>
    {:else}
        <li>No categories yet</li>
    {/each}
</ul>

<h2>All completed todos</h2>
<ul>
    {#each data.todos as todo (todo.id)}
    <li>
        <a href="/todo/{todo.id}">{todo.title}</a>
        <form method="POST" action="?/undo" use:enhance style="display:inline">
            <input type="hidden" name="id" value={todo.id}/>
            <button>Undo</button>
        </form>
        <form method="POST" action="?/delete" use:enhance style="display:inline">
            <input type="hidden" name="id" value={todo.id}/>
            <button>Delete</button>
        </form>
    </li>
    {:else}
        <li>Nothing completed yet</li>
    {/each}
</ul>