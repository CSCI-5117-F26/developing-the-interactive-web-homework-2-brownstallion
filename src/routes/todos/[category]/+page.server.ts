import { redirect, fail, error } from "@sveltejs/kit";
import { todos, toTodo, oid, categoryExists } from "#lib/todos";

export const load = async ({ locals, params }) => {
    if (!locals.user) redirect(303, "/");
    if (!(await categoryExists(locals.user.id, params.category))) {
        error(404, "Category not found");
    }
    const docs = await todos
        .find({ userId: locals.user.id, done: false, category: params.category })
        .sort({ createdAt: -1 })
        .toArray();
    return { category: params.category, todos: docs.map(toTodo) };
};

export const actions = {
    add: async ({ request, locals, params }) => {
        if (!locals.user) redirect(303, "/");
        if (!(await categoryExists(locals.user.id, params.category))) {
            error(404, "Category not found");
        }
    },
    complete: async ({ request, locals }) => {},
    delete: async ({ request, locals })
};