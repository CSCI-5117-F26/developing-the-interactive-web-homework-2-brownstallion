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
        const title = String((await request.formData()).get("title") ?? "").trim();
        if (!title) return fail(400, { error: "Title is required" });
        await todos.insertOne({
            userId: locals.user.id,
            title,
            done: false,
            category: params.category,
            createdAt: new Date()
        });
    },
    complete: async ({ request, locals }) => {
        if (!locals.user) redirect(303, "/");
        const id = oid(String((await request.formData()).get("id")));
        if (id) await todos.updateOne({ _id: id, userId: locals.user.id }, { $set: { done: true } });
    },
    delete: async ({ request, locals }) => {
        if (!locals.user) redirect(303, "/");
        const id = oid(String((await request.formData()).get("id")));
        if (id) await todos.deleteOne({ _id: id, userId: locals.user.id });
    }
};