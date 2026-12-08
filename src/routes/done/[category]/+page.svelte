<script lang="ts">
    import { enhance } from "$app/forms";
    let { data } = $props();
</script>

<h1>Done: {data.category}</h1>
<a href="/done">All Completed Todos</a>
<a href="/todos/{encodeURIComponent(data.category)}">Active todos in this catgory</a>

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
        <li>Nothing completed in this category</li>
    {/each}
</ul>