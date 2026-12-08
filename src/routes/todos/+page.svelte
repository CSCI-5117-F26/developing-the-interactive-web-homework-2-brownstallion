<script lang="ts">
    import { enhance } from "$app/forms";
	import { fromJSONSchema } from "better-auth";
    let { data, form } = $props();
</script>

<h1>My Todos</h1>

<form method = "POST" action="?/add" use:enhance>
    <input name="title" placeholder="New todo" required/>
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
    <li>Nothing to do</li>
    {/each}
</ul>