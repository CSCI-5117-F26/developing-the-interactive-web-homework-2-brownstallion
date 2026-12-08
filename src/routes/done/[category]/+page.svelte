<script lang="ts">
    import { enhance } from "$app/forms";
    let { data } = $props();
</script>

<h1>Done: {data.category}</h1>
<a href="/done">All Completed Todos</a>
<a href="/todos/{encodeURIComponent(data.category)}">Active todos in this catgory</a>

<ul>
    <li>
        
    </li>
</ul>