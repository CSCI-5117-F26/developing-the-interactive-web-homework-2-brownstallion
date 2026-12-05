import { fail } from "@sveltejs/kit";
import { requireUser } from "$lib/auth/guard";
import { createTodo, listTodos } from "$lib/todos";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
    const user = requireUser(locals);
};

export const actions: Actions = {};