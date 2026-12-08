import {redirect} from "@sveltejs/kit";
import { todos, toTodo, oid } from "#lib/todos";

export const load = async ({ locals }) => {
    if (!locals.user) redirect(303, "/");
    const docs = await todos
        .find({ userId: locals.user.id, done: true })
        .sort({ createdAt: -1 })
        .toArray();
    return { todos: docs.map(toTodo) };
};

export const actions = {
    undo: async ({ request, locals }) => {},
    delete: async ({ request, locals }) => {}
};