import {redirect} from "@sveltejs/kit";
import { todos, toTodo, oid, listCategories } from "#lib/todos";

export const load = async ({ locals }) => {
    if (!locals.user) redirect(303, "/");
    const docs = await todos
        .find({ userId: locals.user.id, done: true })
        .sort({ createdAt: -1 })
        .toArray();
    return {
        todos: docs.map(toTodo),
        categories: await listCategories(locals.user.id)
    };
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