import { redirect, fail } from "@sveltejs/kit";
import { todos, toTodo, oid, categories, listCategories } from "#lib/todos";

export const load = async ({ locals }) => {
    if (!locals.user) redirect(303, "/");
    const docs = await todos
        .find({ userId: locals.user.id, done: false })
        .sort({ createdAt: -1 })
        .toArray();
    return {
        todos: docs.map(toTodo),
        categories: await listCategories(locals.user.id)
    };
};

export const actions = {
    add: async ({ request, locals }) => {
        if (!locals.user) redirect(303, "/");
        const title = String((await request.formData()).get("title") ?? "").trim();
        if (!title) return fail(400, { error: "Title is required" });
        await todos.insertOne({
            userId: locals.user.id,
            title,
            done: false,
            category: null,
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
    },
    addCategory: async ({ request, locals }) => {
        if (!locals.user) redirect(303, "/");
        const name = String((await request.formData()).get("name") ?? "").trim();
        if (!name) return fail(400, { categoryError: "Category name is required" });
        const existing = await categories.findOne({ userId: locals.user.id, name });
        if (existing) return fail(400, { categoryError: "Category already exists" });
        await categories.insertOne({ userId: locals.user.id, name });
    },
    deleteCategory: async ({ request, locals }) => {
        if (!locals.user) redirect(303, "/");
        const id = oid(String((await request.formData()).get("id")));
        if (id) await categories.deleteOne({ _id: id, userId: locals.user.id });
    }
};