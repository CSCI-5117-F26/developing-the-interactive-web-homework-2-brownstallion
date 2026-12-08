import { redirect, error } from "@sveltejs/kit";
import { todos, toTodo, oid, categoryExists } from "#lib/todos";

export const load = async ({ locals, params }) => {
    if (!locals.user) redirect(303, "/");
    if (!(await categoryExists(locals.user.id, done: true, category: params.category))) {
        error(404, "Category not found");
    }
};

export const actions = {};