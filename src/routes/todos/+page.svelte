<script lang="ts">
    import { enhance } from "$app/forms";
    let { data, form } = $props();
</script>

<h1>My Todos</h1>
<a href="/done">View completed todos</a>

<h2>Categories</h2>
<ul>
    {#each data.categories as cat (cat.id)}
    <li>
        <a href="/todos/{encodeURIComponent(cat.name)}">{cat.name}</a>
        <form method="POST" action="?/deleteCategory" use:enhance style="display:inline">
            <input type="hidden" name="id" value={cat.id}/>
            <button>Delete category</button>
        </form>
    </li>
    {:else}
        <li>No categories yet</li>
    {/each}
</ul>

<form method="POST" action="?/addCategory" use:enhance>
    <input name="name" placeholder="New category" required/>
    <button>Add category</button>
</form>
{#if form?.categoryError}<p>{form.categoryError}</p>{/if}

<h2>All active todos</h2>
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