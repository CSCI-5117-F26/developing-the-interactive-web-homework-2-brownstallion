import { redirect, error } from "@sveltejs/kit";
import { todos, toTodo, oid, categoryExists } from "#lib/todos";

export const load = async ({ locals, params }) => {
    if (!locals.user) redirect(303, "/");
    if (!(await categoryExists(locals.user.id, params.category))) {
        error(404, "Category not found");
    }
    const docs = await todos
        .find({ user.id: locals.user.id, done: true, category: params.category })
        .sort({ createdAt: -1 })
        .toArray();
    return { category: params.category, todos: docs.map(toTodo) };
};

export const actions = {
    undo: async ({ request, locals }) => {
        if (!locals.user) redirect(303, "/");
        const id = oid(String((await request.formData()).get("id")));
        if (id) await todos.updateOne({ _id: id, userId: locals.user.id }, { $set: { done: false } });
    },
    delete: async ({ request, locals }) => {
        if (!locals.user) redirect(303, "/");
        const id = oid(String((await request.formData()).get("id")));
        if (id) await todos.deleteOne({ _id: id, userId: locals.user.id });
    }
};